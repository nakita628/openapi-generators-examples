import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getHooksKey() {
  return ['hooks'] as const
}

export function getPostHooksMutationKey() {
  return ['hooks', '/hooks', 'POST'] as const
}

export function getPostHooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.hooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.hooks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.hooks.post>[0]
      options?: Parameters<typeof client.hooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostHooks<
  TError = Exclude<Awaited<ReturnType<typeof client.hooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.hooks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.hooks.post>[0]
            options?: Parameters<typeof client.hooks.post>[1]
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
  const mutationDefaults = getPostHooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteHooksIdMutationKey() {
  return ['hooks', '/hooks/{id}', 'DELETE'] as const
}

export function getDeleteHooksIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hooks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.hooks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.hooks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.hooks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.hooks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteHooksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hooks(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteHooksId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.hooks>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.hooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hooks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.hooks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.hooks>['delete']>[1]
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
  const mutationDefaults = getDeleteHooksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
