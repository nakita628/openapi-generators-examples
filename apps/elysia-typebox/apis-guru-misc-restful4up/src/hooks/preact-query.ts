import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getApplyYaraRulesKey() {
  return ['apply-yara-rules'] as const
}

export function getCleanKey() {
  return ['clean'] as const
}

export function getEmulationOutputKey() {
  return ['emulation-output'] as const
}

export function getGeneratePartialYaraRulesKey() {
  return ['generate-partial-yara-rules'] as const
}

export function getUnpackKey() {
  return ['unpack'] as const
}

export function getPostApplyYaraRulesMutationKey() {
  return ['apply-yara-rules', '/apply-yara-rules', 'POST'] as const
}

export function getPostApplyYaraRulesMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['apply-yara-rules']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['apply-yara-rules']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['apply-yara-rules']['post']>[0]
      options?: Parameters<(typeof client)['apply-yara-rules']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApplyYaraRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['apply-yara-rules'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApplyYaraRules<
  TError = Exclude<Awaited<ReturnType<(typeof client)['apply-yara-rules']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['apply-yara-rules']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['apply-yara-rules']['post']>[0]
          options?: Parameters<(typeof client)['apply-yara-rules']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApplyYaraRulesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHeadCleanQueryKey() {
  return ['clean', '/clean'] as const
}

export function getHeadCleanQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.clean.head>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clean.head>>['error'], null>,
>(options?: Parameters<typeof client.clean.head>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.clean.head>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHeadCleanQueryKey>
  >({
    queryKey: getHeadCleanQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.clean.head({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHeadClean<
  TData = Extract<Awaited<ReturnType<typeof client.clean.head>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clean.head>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.clean.head>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHeadCleanQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.clean.head>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHeadCleanQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHeadClean<
  TData = Extract<Awaited<ReturnType<typeof client.clean.head>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.clean.head>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.clean.head>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHeadCleanQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.clean.head>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHeadCleanQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostEmulationOutputMutationKey() {
  return ['emulation-output', '/emulation-output', 'POST'] as const
}

export function getPostEmulationOutputMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['emulation-output']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['emulation-output']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['emulation-output']['post']>[0]
      options?: Parameters<(typeof client)['emulation-output']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmulationOutputMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['emulation-output'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmulationOutput<
  TError = Exclude<Awaited<ReturnType<(typeof client)['emulation-output']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['emulation-output']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['emulation-output']['post']>[0]
          options?: Parameters<(typeof client)['emulation-output']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEmulationOutputMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGeneratePartialYaraRulesMutationKey() {
  return ['generate-partial-yara-rules', '/generate-partial-yara-rules', 'POST'] as const
}

export function getPostGeneratePartialYaraRulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['generate-partial-yara-rules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['generate-partial-yara-rules']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['generate-partial-yara-rules']['post']>[0]
      options?: Parameters<(typeof client)['generate-partial-yara-rules']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGeneratePartialYaraRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['generate-partial-yara-rules'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGeneratePartialYaraRules<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['generate-partial-yara-rules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['generate-partial-yara-rules']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['generate-partial-yara-rules']['post']>[0]
          options?: Parameters<(typeof client)['generate-partial-yara-rules']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGeneratePartialYaraRulesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUnpackMutationKey() {
  return ['unpack', '/unpack', 'POST'] as const
}

export function getPostUnpackMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.unpack.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.unpack.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.unpack.post>[0]
      options?: Parameters<typeof client.unpack.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUnpackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.unpack.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUnpack<
  TError = Exclude<Awaited<ReturnType<typeof client.unpack.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.unpack.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.unpack.post>[0]
          options?: Parameters<typeof client.unpack.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUnpackMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
