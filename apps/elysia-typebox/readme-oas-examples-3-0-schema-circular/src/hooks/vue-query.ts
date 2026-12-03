import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getCircularKey() {
  return ['circular'] as const
}

export function getNestedTestKey() {
  return ['nestedTest'] as const
}

export function getNotQuiteCircularKey() {
  return ['not-quite-circular'] as const
}

export function getPutNestedTestMutationKey() {
  return ['nestedTest', '/nestedTest', 'PUT'] as const
}

export function getPutNestedTestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.nestedTest.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.nestedTest.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.nestedTest.put>[0]
      options?: Parameters<typeof client.nestedTest.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNestedTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.nestedTest.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutNestedTest<
  TError = Exclude<Awaited<ReturnType<typeof client.nestedTest.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.nestedTest.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.nestedTest.put>[0]
            options?: Parameters<typeof client.nestedTest.put>[1]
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
  const mutationDefaults = getPutNestedTestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutCircularMutationKey() {
  return ['circular', '/circular', 'PUT'] as const
}

export function getPutCircularMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.circular.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.circular.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.circular.put>[0]
      options: Parameters<typeof client.circular.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCircularMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.circular.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCircular<
  TError = Exclude<Awaited<ReturnType<typeof client.circular.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.circular.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.circular.put>[0]
            options: Parameters<typeof client.circular.put>[1]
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
  const mutationDefaults = getPutCircularMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostNotQuiteCircularMutationKey() {
  return ['not-quite-circular', '/not-quite-circular', 'POST'] as const
}

export function getPostNotQuiteCircularMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['not-quite-circular']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['not-quite-circular']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['not-quite-circular']['post']>[0]
      options?: Parameters<(typeof client)['not-quite-circular']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotQuiteCircularMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['not-quite-circular'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNotQuiteCircular<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['not-quite-circular']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['not-quite-circular']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['not-quite-circular']['post']>[0]
            options?: Parameters<(typeof client)['not-quite-circular']['post']>[1]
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
  const mutationDefaults = getPostNotQuiteCircularMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
