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

export function getAppstoreKey() {
  return ['appstore'] as const
}

export function getV1Key() {
  return ['v1'] as const
}

export function getPostAppstoreV1ApplicationChargesJsonMutationKey() {
  return ['appstore', '/appstore/v1/application_charges.json', 'POST'] as const
}

export function getPostAppstoreV1ApplicationChargesJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.appstore.v1)['application_charges.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.appstore.v1)['application_charges.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.appstore.v1)['application_charges.json']['post']>[0]
      options?: Parameters<(typeof client.appstore.v1)['application_charges.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppstoreV1ApplicationChargesJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.appstore.v1['application_charges.json'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAppstoreV1ApplicationChargesJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.appstore.v1)['application_charges.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.appstore.v1)['application_charges.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.appstore.v1)['application_charges.json']['post']>[0]
          options?: Parameters<(typeof client.appstore.v1)['application_charges.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppstoreV1ApplicationChargesJsonMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAppstoreV1InstallationJsonMutationKey() {
  return ['appstore', '/appstore/v1/installation.json', 'DELETE'] as const
}

export function getDeleteAppstoreV1InstallationJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.appstore.v1)['installation.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.appstore.v1)['installation.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.appstore.v1)['installation.json']['delete']>[0]
      options?: Parameters<(typeof client.appstore.v1)['installation.json']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppstoreV1InstallationJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.appstore.v1['installation.json'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppstoreV1InstallationJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.appstore.v1)['installation.json']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.appstore.v1)['installation.json']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.appstore.v1)['installation.json']['delete']>[0]
          options?: Parameters<(typeof client.appstore.v1)['installation.json']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAppstoreV1InstallationJsonMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAppstoreV1RecurringApplicationChargesRecurringApplicationChargeIdUsageChargesJsonMutationKey() {
  return [
    'appstore',
    '/appstore/v1/recurring_application_charges/{recurringApplicationChargeId}/usage_charges.json',
    'POST',
  ] as const
}

export function getPostAppstoreV1RecurringApplicationChargesRecurringApplicationChargeIdUsageChargesJsonMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.appstore.v1.recurring_application_charges
        >['usage_charges.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.appstore.v1.recurring_application_charges>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.appstore.v1.recurring_application_charges
          >['usage_charges.json']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          typeof client.appstore.v1.recurring_application_charges
        >['usage_charges.json']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          typeof client.appstore.v1.recurring_application_charges
        >['usage_charges.json']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAppstoreV1RecurringApplicationChargesRecurringApplicationChargeIdUsageChargesJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.appstore.v1
        .recurring_application_charges(params)
        ['usage_charges.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppstoreV1RecurringApplicationChargesRecurringApplicationChargeIdUsageChargesJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.appstore.v1.recurring_application_charges
        >['usage_charges.json']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.appstore.v1.recurring_application_charges>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.appstore.v1.recurring_application_charges
              >['usage_charges.json']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              typeof client.appstore.v1.recurring_application_charges
            >['usage_charges.json']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.appstore.v1.recurring_application_charges
            >['usage_charges.json']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostAppstoreV1RecurringApplicationChargesRecurringApplicationChargeIdUsageChargesJsonMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAppstoreV1ScriptTagsJsonQueryKey() {
  return ['appstore', '/appstore/v1/script_tags.json'] as const
}

export function getAppstoreV1ScriptTagsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.appstore.v1)['script_tags.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.appstore.v1)['script_tags.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.appstore.v1)['script_tags.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.appstore.v1)['script_tags.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppstoreV1ScriptTagsJsonQueryKey>
  >({
    queryKey: getAppstoreV1ScriptTagsJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.appstore.v1['script_tags.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppstoreV1ScriptTagsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.appstore.v1)['script_tags.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.appstore.v1)['script_tags.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.appstore.v1)['script_tags.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppstoreV1ScriptTagsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.appstore.v1)['script_tags.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAppstoreV1ScriptTagsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAppstoreV1ScriptTagsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.appstore.v1)['script_tags.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.appstore.v1)['script_tags.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.appstore.v1)['script_tags.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppstoreV1ScriptTagsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.appstore.v1)['script_tags.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAppstoreV1ScriptTagsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAppstoreV1ScriptTagsJsonMutationKey() {
  return ['appstore', '/appstore/v1/script_tags.json', 'POST'] as const
}

export function getPostAppstoreV1ScriptTagsJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.appstore.v1)['script_tags.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.appstore.v1)['script_tags.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.appstore.v1)['script_tags.json']['post']>[0]
      options?: Parameters<(typeof client.appstore.v1)['script_tags.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppstoreV1ScriptTagsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.appstore.v1['script_tags.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppstoreV1ScriptTagsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.appstore.v1)['script_tags.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.appstore.v1)['script_tags.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.appstore.v1)['script_tags.json']['post']>[0]
          options?: Parameters<(typeof client.appstore.v1)['script_tags.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppstoreV1ScriptTagsJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1InlineScriptTagsJsonQueryKey() {
  return ['v1', '/v1/inline_script_tags.json'] as const
}

export function getV1InlineScriptTagsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['inline_script_tags.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['inline_script_tags.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1)['inline_script_tags.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['inline_script_tags.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1InlineScriptTagsJsonQueryKey>
  >({
    queryKey: getV1InlineScriptTagsJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['inline_script_tags.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1InlineScriptTagsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['inline_script_tags.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['inline_script_tags.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['inline_script_tags.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1InlineScriptTagsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['inline_script_tags.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1InlineScriptTagsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1InlineScriptTagsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['inline_script_tags.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['inline_script_tags.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['inline_script_tags.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1InlineScriptTagsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['inline_script_tags.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1InlineScriptTagsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1InlineScriptTagsJsonMutationKey() {
  return ['v1', '/v1/inline_script_tags.json', 'POST'] as const
}

export function getPostV1InlineScriptTagsJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['inline_script_tags.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['inline_script_tags.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['inline_script_tags.json']['post']>[0]
      options?: Parameters<(typeof client.v1)['inline_script_tags.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1InlineScriptTagsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['inline_script_tags.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1InlineScriptTagsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['inline_script_tags.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['inline_script_tags.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['inline_script_tags.json']['post']>[0]
          options?: Parameters<(typeof client.v1)['inline_script_tags.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1InlineScriptTagsJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ScriptTagsJsonQueryKey() {
  return ['v1', '/v1/script_tags.json'] as const
}

export function getV1ScriptTagsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['script_tags.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['script_tags.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1)['script_tags.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['script_tags.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ScriptTagsJsonQueryKey>
  >({
    queryKey: getV1ScriptTagsJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['script_tags.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1ScriptTagsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['script_tags.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['script_tags.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['script_tags.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ScriptTagsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['script_tags.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ScriptTagsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1ScriptTagsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['script_tags.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['script_tags.json']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['script_tags.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ScriptTagsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['script_tags.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ScriptTagsJsonQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1ScriptTagsJsonMutationKey() {
  return ['v1', '/v1/script_tags.json', 'POST'] as const
}

export function getPostV1ScriptTagsJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['script_tags.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['script_tags.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['script_tags.json']['post']>[0]
      options?: Parameters<(typeof client.v1)['script_tags.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ScriptTagsJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['script_tags.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ScriptTagsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['script_tags.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['script_tags.json']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['script_tags.json']['post']>[0]
          options?: Parameters<(typeof client.v1)['script_tags.json']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ScriptTagsJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
