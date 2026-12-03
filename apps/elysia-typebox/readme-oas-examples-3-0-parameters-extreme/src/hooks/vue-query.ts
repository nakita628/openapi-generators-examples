import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getAnythingKey() {
  return ['anything'] as const
}

export function getPostAnythingAllParamTypesIdId2MutationKey() {
  return ['anything', '/anything/all-param-types/{id}/{id2}', 'POST'] as const
}

export function getPostAnythingAllParamTypesIdId2MutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.anything)['all-param-types']>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.anything)['all-param-types']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.anything)['all-param-types']>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.anything)['all-param-types']>>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.anything)['all-param-types']>>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.anything)['all-param-types']>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnythingAllParamTypesIdId2MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.anything['all-param-types'](toValue(params))(
        toValue(params2),
      ).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnythingAllParamTypesIdId2<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.anything)['all-param-types']>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.anything)['all-param-types']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client.anything)['all-param-types']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client.anything)['all-param-types']>>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<(typeof client.anything)['all-param-types']>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.anything)['all-param-types']>>['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAnythingAllParamTypesIdId2MutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
