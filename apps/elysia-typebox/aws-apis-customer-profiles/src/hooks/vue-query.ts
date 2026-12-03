import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getDomainsKey() {
  return ['domains'] as const
}

export function getIntegrationsKey() {
  return ['integrations'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getTemplatesKey() {
  return ['templates'] as const
}

export function getPostDomainsDomainNameProfilesKeysMutationKey() {
  return ['domains', '/domains/{DomainName}/profiles/keys', 'POST'] as const
}

export function getPostDomainsDomainNameProfilesKeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['keys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.domains>['profiles']['keys']['post']>[0]
      options?: Parameters<ReturnType<typeof client.domains>['profiles']['keys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomainsDomainNameProfilesKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .domains(toValue(params))
        .profiles.keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDomainsDomainNameProfilesKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['keys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['keys']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.domains>['profiles']['keys']['post']>[0]
            options?: Parameters<ReturnType<typeof client.domains>['profiles']['keys']['post']>[1]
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
  const mutationDefaults = getPostDomainsDomainNameProfilesKeysMutationOptions<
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

export function getDomainsDomainNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
) {
  return ['domains', '/domains/{DomainName}', toValue(params)] as const
}

export function getDomainsDomainNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: Parameters<ReturnType<typeof client.domains>['get']>[0],
) {
  return {
    queryKey: computed(() => getDomainsDomainNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .domains(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDomainsDomainName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDomainsDomainNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domains>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDomainsDomainNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .domains(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutDomainsDomainNameMutationKey() {
  return ['domains', '/domains/{DomainName}', 'PUT'] as const
}

export function getPutDomainsDomainNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.domains>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.domains>['put']>[0]
      options?: Parameters<ReturnType<typeof client.domains>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDomainsDomainNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domains(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDomainsDomainName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.domains>['put']>[0]
            options?: Parameters<ReturnType<typeof client.domains>['put']>[1]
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
  const mutationDefaults = getPutDomainsDomainNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDomainsDomainNameMutationKey() {
  return ['domains', '/domains/{DomainName}', 'POST'] as const
}

export function getPostDomainsDomainNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domains>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.domains>['post']>[0]
      options?: Parameters<ReturnType<typeof client.domains>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomainsDomainNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domains(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDomainsDomainName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.domains>['post']>[0]
            options?: Parameters<ReturnType<typeof client.domains>['post']>[1]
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
  const mutationDefaults = getPostDomainsDomainNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDomainsDomainNameMutationKey() {
  return ['domains', '/domains/{DomainName}', 'DELETE'] as const
}

export function getDeleteDomainsDomainNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domains>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.domains>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.domains>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDomainsDomainNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domains(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDomainsDomainName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.domains>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.domains>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.domains>['delete']>[1]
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
  const mutationDefaults = getDeleteDomainsDomainNameMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDomainsDomainNameWorkflowsIntegrationsMutationKey() {
  return ['domains', '/domains/{DomainName}/workflows/integrations', 'POST'] as const
}

export function getPostDomainsDomainNameWorkflowsIntegrationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.domains>['workflows']['integrations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domains>['workflows']['integrations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.domains>['workflows']['integrations']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.domains>['workflows']['integrations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomainsDomainNameWorkflowsIntegrationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .domains(toValue(params))
        .workflows.integrations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDomainsDomainNameWorkflowsIntegrations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.domains>['workflows']['integrations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.domains>['workflows']['integrations']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.domains>['workflows']['integrations']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.domains>['workflows']['integrations']['post']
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
  const mutationDefaults = getPostDomainsDomainNameWorkflowsIntegrationsMutationOptions<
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

export function getPutDomainsDomainNameProfilesMutationKey() {
  return ['domains', '/domains/{DomainName}/profiles', 'PUT'] as const
}

export function getPutDomainsDomainNameProfilesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.domains>['profiles']['put']>[0]
      options?: Parameters<ReturnType<typeof client.domains>['profiles']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDomainsDomainNameProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domains(toValue(params)).profiles.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDomainsDomainNameProfiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.domains>['profiles']['put']>[0]
            options?: Parameters<ReturnType<typeof client.domains>['profiles']['put']>[1]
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
  const mutationDefaults = getPutDomainsDomainNameProfilesMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDomainsDomainNameProfilesMutationKey() {
  return ['domains', '/domains/{DomainName}/profiles', 'POST'] as const
}

export function getPostDomainsDomainNameProfilesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.domains>['profiles']['post']>[0]
      options?: Parameters<ReturnType<typeof client.domains>['profiles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomainsDomainNameProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domains(toValue(params)).profiles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDomainsDomainNameProfiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.domains>['profiles']['post']>[0]
            options?: Parameters<ReturnType<typeof client.domains>['profiles']['post']>[1]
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
  const mutationDefaults = getPostDomainsDomainNameProfilesMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDomainsDomainNameIntegrationsDeleteMutationKey() {
  return ['domains', '/domains/{DomainName}/integrations/delete', 'POST'] as const
}

export function getPostDomainsDomainNameIntegrationsDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.domains>['integrations']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domains>['integrations']['delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.domains>['integrations']['delete']['post']>[0]
      options?: Parameters<ReturnType<typeof client.domains>['integrations']['delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomainsDomainNameIntegrationsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .domains(toValue(params))
        .integrations.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDomainsDomainNameIntegrationsDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.domains>['integrations']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.domains>['integrations']['delete']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.domains>['integrations']['delete']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.domains>['integrations']['delete']['post']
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
  const mutationDefaults = getPostDomainsDomainNameIntegrationsDeleteMutationOptions<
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

export function getPostDomainsDomainNameProfilesDeleteMutationKey() {
  return ['domains', '/domains/{DomainName}/profiles/delete', 'POST'] as const
}

export function getPostDomainsDomainNameProfilesDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.domains>['profiles']['delete']['post']>[0]
      options?: Parameters<ReturnType<typeof client.domains>['profiles']['delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomainsDomainNameProfilesDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .domains(toValue(params))
        .profiles.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDomainsDomainNameProfilesDelete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.domains>['profiles']['delete']['post']>[0]
            options?: Parameters<ReturnType<typeof client.domains>['profiles']['delete']['post']>[1]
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
  const mutationDefaults = getPostDomainsDomainNameProfilesDeleteMutationOptions<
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

export function getPostDomainsDomainNameProfilesKeysDeleteMutationKey() {
  return ['domains', '/domains/{DomainName}/profiles/keys/delete', 'POST'] as const
}

export function getPostDomainsDomainNameProfilesKeysDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.domains>['profiles']['keys']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['keys']['delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.domains>['profiles']['keys']['delete']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.domains>['profiles']['keys']['delete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomainsDomainNameProfilesKeysDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .domains(toValue(params))
        .profiles.keys.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDomainsDomainNameProfilesKeysDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.domains>['profiles']['keys']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.domains>['profiles']['keys']['delete']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.domains>['profiles']['keys']['delete']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.domains>['profiles']['keys']['delete']['post']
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
  const mutationDefaults = getPostDomainsDomainNameProfilesKeysDeleteMutationOptions<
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

export function getPostDomainsDomainNameProfilesObjectsDeleteMutationKey() {
  return ['domains', '/domains/{DomainName}/profiles/objects/delete', 'POST'] as const
}

export function getPostDomainsDomainNameProfilesObjectsDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.domains>['profiles']['objects']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.domains>['profiles']['objects']['delete']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.domains>['profiles']['objects']['delete']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.domains>['profiles']['objects']['delete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomainsDomainNameProfilesObjectsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .domains(toValue(params))
        .profiles.objects.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDomainsDomainNameProfilesObjectsDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.domains>['profiles']['objects']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.domains>['profiles']['objects']['delete']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.domains>['profiles']['objects']['delete']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.domains>['profiles']['objects']['delete']['post']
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
  const mutationDefaults = getPostDomainsDomainNameProfilesObjectsDeleteMutationOptions<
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

export function getDomainsDomainNameObjectTypesObjectTypeNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.domains>['object-types']>[0]>,
) {
  return [
    'domains',
    '/domains/{DomainName}/object-types/{ObjectTypeName}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getDomainsDomainNameObjectTypesObjectTypeNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.domains>['object-types']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.domains>['object-types']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getDomainsDomainNameObjectTypesObjectTypeNameQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .domains(toValue(params))
        ['object-types'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDomainsDomainNameObjectTypesObjectTypeName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>['object-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.domains>['object-types']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.domains>['object-types']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.domains>['object-types']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.domains>['object-types']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDomainsDomainNameObjectTypesObjectTypeNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.domains>['object-types']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getDomainsDomainNameObjectTypesObjectTypeNameQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .domains(toValue(params))
          ['object-types'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutDomainsDomainNameObjectTypesObjectTypeNameMutationKey() {
  return ['domains', '/domains/{DomainName}/object-types/{ObjectTypeName}', 'PUT'] as const
}

export function getPutDomainsDomainNameObjectTypesObjectTypeNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.domains>['object-types']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.domains>['object-types']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>['object-types']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.domains>['object-types']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.domains>['object-types']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDomainsDomainNameObjectTypesObjectTypeNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .domains(toValue(params))
        ['object-types'](toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDomainsDomainNameObjectTypesObjectTypeName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.domains>['object-types']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.domains>['object-types']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.domains>['object-types']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.domains>['object-types']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.domains>['object-types']>['put']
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
  const mutationDefaults = getPutDomainsDomainNameObjectTypesObjectTypeNameMutationOptions<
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

export function getDeleteDomainsDomainNameObjectTypesObjectTypeNameMutationKey() {
  return ['domains', '/domains/{DomainName}/object-types/{ObjectTypeName}', 'DELETE'] as const
}

export function getDeleteDomainsDomainNameObjectTypesObjectTypeNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.domains>['object-types']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.domains>['object-types']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>['object-types']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.domains>['object-types']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.domains>['object-types']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDomainsDomainNameObjectTypesObjectTypeNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .domains(toValue(params))
        ['object-types'](toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDomainsDomainNameObjectTypesObjectTypeName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.domains>['object-types']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.domains>['object-types']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.domains>['object-types']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.domains>['object-types']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.domains>['object-types']>['delete']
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
  const mutationDefaults = getDeleteDomainsDomainNameObjectTypesObjectTypeNameMutationOptions<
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

export function getDomainsDomainNameWorkflowsWorkflowIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.domains>['workflows']>[0]>,
) {
  return [
    'domains',
    '/domains/{DomainName}/workflows/{WorkflowId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getDomainsDomainNameWorkflowsWorkflowIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.domains>['workflows']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.domains>['workflows']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDomainsDomainNameWorkflowsWorkflowIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .domains(toValue(params))
        .workflows(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDomainsDomainNameWorkflowsWorkflowId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>['workflows']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>['workflows']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.domains>['workflows']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>['workflows']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>['workflows']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDomainsDomainNameWorkflowsWorkflowIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.domains>['workflows']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDomainsDomainNameWorkflowsWorkflowIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .domains(toValue(params))
          .workflows(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteDomainsDomainNameWorkflowsWorkflowIdMutationKey() {
  return ['domains', '/domains/{DomainName}/workflows/{WorkflowId}', 'DELETE'] as const
}

export function getDeleteDomainsDomainNameWorkflowsWorkflowIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.domains>['workflows']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.domains>['workflows']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>['workflows']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.domains>['workflows']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.domains>['workflows']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDomainsDomainNameWorkflowsWorkflowIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .domains(toValue(params))
        .workflows(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDomainsDomainNameWorkflowsWorkflowId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.domains>['workflows']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.domains>['workflows']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.domains>['workflows']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.domains>['workflows']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.domains>['workflows']>['delete']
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
  const mutationDefaults = getDeleteDomainsDomainNameWorkflowsWorkflowIdMutationOptions<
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

export function getPostDomainsDomainNameIdentityResolutionJobsAutoMergingPreviewMutationKey() {
  return [
    'domains',
    '/domains/{DomainName}/identity-resolution-jobs/auto-merging-preview',
    'POST',
  ] as const
}

export function getPostDomainsDomainNameIdentityResolutionJobsAutoMergingPreviewMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.domains
        >['identity-resolution-jobs']['auto-merging-preview']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.domains
          >['identity-resolution-jobs']['auto-merging-preview']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          typeof client.domains
        >['identity-resolution-jobs']['auto-merging-preview']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          typeof client.domains
        >['identity-resolution-jobs']['auto-merging-preview']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomainsDomainNameIdentityResolutionJobsAutoMergingPreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .domains(toValue(params))
        ['identity-resolution-jobs']['auto-merging-preview'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDomainsDomainNameIdentityResolutionJobsAutoMergingPreview<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.domains
        >['identity-resolution-jobs']['auto-merging-preview']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.domains
                >['identity-resolution-jobs']['auto-merging-preview']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                typeof client.domains
              >['identity-resolution-jobs']['auto-merging-preview']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.domains
              >['identity-resolution-jobs']['auto-merging-preview']['post']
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
  const mutationDefaults =
    getPostDomainsDomainNameIdentityResolutionJobsAutoMergingPreviewMutationOptions<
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

export function getDomainsDomainNameIdentityResolutionJobsJobIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.domains>['identity-resolution-jobs']>[0]
  >,
) {
  return [
    'domains',
    '/domains/{DomainName}/identity-resolution-jobs/{JobId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getDomainsDomainNameIdentityResolutionJobsJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.domains>['identity-resolution-jobs']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.domains>['identity-resolution-jobs']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDomainsDomainNameIdentityResolutionJobsJobIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .domains(toValue(params))
        ['identity-resolution-jobs'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDomainsDomainNameIdentityResolutionJobsJobId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.domains>['identity-resolution-jobs']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.domains>['identity-resolution-jobs']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.domains>['identity-resolution-jobs']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.domains>['identity-resolution-jobs']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.domains>['identity-resolution-jobs']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDomainsDomainNameIdentityResolutionJobsJobIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.domains>['identity-resolution-jobs']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getDomainsDomainNameIdentityResolutionJobsJobIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .domains(toValue(params))
          ['identity-resolution-jobs'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDomainsDomainNameIntegrationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: Parameters<ReturnType<typeof client.domains>['integrations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domains', '/domains/{DomainName}/integrations', toValue(params), keyArgs] as const
}

export function getDomainsDomainNameIntegrationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: Parameters<ReturnType<typeof client.domains>['integrations']['get']>[0],
) {
  return {
    queryKey: computed(() => getDomainsDomainNameIntegrationsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .domains(toValue(params))
        .integrations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDomainsDomainNameIntegrations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['integrations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['integrations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['integrations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['integrations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDomainsDomainNameIntegrationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domains>['integrations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDomainsDomainNameIntegrationsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .domains(toValue(params))
          .integrations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutDomainsDomainNameIntegrationsMutationKey() {
  return ['domains', '/domains/{DomainName}/integrations', 'PUT'] as const
}

export function getPutDomainsDomainNameIntegrationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['integrations']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domains>['integrations']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.domains>['integrations']['put']>[0]
      options?: Parameters<ReturnType<typeof client.domains>['integrations']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDomainsDomainNameIntegrationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domains(toValue(params)).integrations.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDomainsDomainNameIntegrations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['integrations']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['integrations']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.domains>['integrations']['put']>[0]
            options?: Parameters<ReturnType<typeof client.domains>['integrations']['put']>[1]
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
  const mutationDefaults = getPutDomainsDomainNameIntegrationsMutationOptions<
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

export function getPostDomainsDomainNameIntegrationsMutationKey() {
  return ['domains', '/domains/{DomainName}/integrations', 'POST'] as const
}

export function getPostDomainsDomainNameIntegrationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['integrations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domains>['integrations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.domains>['integrations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.domains>['integrations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomainsDomainNameIntegrationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domains(toValue(params)).integrations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDomainsDomainNameIntegrations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['integrations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['integrations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.domains>['integrations']['post']>[0]
            options?: Parameters<ReturnType<typeof client.domains>['integrations']['post']>[1]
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
  const mutationDefaults = getPostDomainsDomainNameIntegrationsMutationOptions<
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

export function getDomainsDomainNameMatchesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: Parameters<ReturnType<typeof client.domains>['matches']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domains', '/domains/{DomainName}/matches', toValue(params), keyArgs] as const
}

export function getDomainsDomainNameMatchesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: Parameters<ReturnType<typeof client.domains>['matches']['get']>[0],
) {
  return {
    queryKey: computed(() => getDomainsDomainNameMatchesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .domains(toValue(params))
        .matches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDomainsDomainNameMatches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['matches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['matches']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['matches']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['matches']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDomainsDomainNameMatchesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domains>['matches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDomainsDomainNameMatchesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .domains(toValue(params))
          .matches.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTemplatesTemplateIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
) {
  return ['templates', '/templates/{TemplateId}', toValue(params)] as const
}

export function getTemplatesTemplateIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options?: Parameters<ReturnType<typeof client.templates>['get']>[0],
) {
  return {
    queryKey: computed(() => getTemplatesTemplateIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .templates(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTemplatesTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.templates>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.templates>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTemplatesTemplateIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTemplatesTemplateIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .templates(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDomainsDomainNameWorkflowsWorkflowIdStepsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.domains>['workflows']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.domains>['workflows']>['steps']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'domains',
    '/domains/{DomainName}/workflows/{WorkflowId}/steps',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getDomainsDomainNameWorkflowsWorkflowIdStepsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.domains>['workflows']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.domains>['workflows']>['steps']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDomainsDomainNameWorkflowsWorkflowIdStepsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .domains(toValue(params))
        .workflows(toValue(params2))
        .steps.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDomainsDomainNameWorkflowsWorkflowIdSteps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.domains>['workflows']>['steps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.domains>['workflows']>['steps']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.domains>['workflows']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.domains>['workflows']>['steps']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.domains>['workflows']>['steps']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDomainsDomainNameWorkflowsWorkflowIdStepsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.domains>['workflows']>['steps']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getDomainsDomainNameWorkflowsWorkflowIdStepsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .domains(toValue(params))
          .workflows(toValue(params2))
          .steps.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostIntegrationsMutationKey() {
  return ['integrations', '/integrations', 'POST'] as const
}

export function getPostIntegrationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.integrations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.integrations.post>[0]
      options?: Parameters<typeof client.integrations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIntegrationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.integrations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIntegrations<
  TError = Exclude<Awaited<ReturnType<typeof client.integrations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.integrations.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.integrations.post>[0]
            options?: Parameters<typeof client.integrations.post>[1]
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
  const mutationDefaults = getPostIntegrationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDomainsQueryKey(options?: Parameters<typeof client.domains.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domains', '/domains', keyArgs] as const
}

export function getDomainsQueryOptions(options?: Parameters<typeof client.domains.get>[0]) {
  return {
    queryKey: getDomainsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.domains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDomains<
  TData = Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.domains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.domains.get>>, { error: null }>['data'],
          ReturnType<typeof getDomainsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDomainsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.domains.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDomainsDomainNameIdentityResolutionJobsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: Parameters<ReturnType<typeof client.domains>['identity-resolution-jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'domains',
    '/domains/{DomainName}/identity-resolution-jobs',
    toValue(params),
    keyArgs,
  ] as const
}

export function getDomainsDomainNameIdentityResolutionJobsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: Parameters<ReturnType<typeof client.domains>['identity-resolution-jobs']['get']>[0],
) {
  return {
    queryKey: computed(() => getDomainsDomainNameIdentityResolutionJobsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .domains(toValue(params))
        ['identity-resolution-jobs'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDomainsDomainNameIdentityResolutionJobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['identity-resolution-jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.domains>['identity-resolution-jobs']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.domains>['identity-resolution-jobs']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.domains>['identity-resolution-jobs']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDomainsDomainNameIdentityResolutionJobsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domains>['identity-resolution-jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getDomainsDomainNameIdentityResolutionJobsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .domains(toValue(params))
          ['identity-resolution-jobs'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTemplatesQueryKey(options?: Parameters<typeof client.templates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['templates', '/templates', keyArgs] as const
}

export function getTemplatesQueryOptions(options?: Parameters<typeof client.templates.get>[0]) {
  return {
    queryKey: getTemplatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTemplates<
  TData = Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.templates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.templates.get>>, { error: null }>['data'],
          ReturnType<typeof getTemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTemplatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.templates.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDomainsDomainNameObjectTypesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: Parameters<ReturnType<typeof client.domains>['object-types']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['domains', '/domains/{DomainName}/object-types', toValue(params), keyArgs] as const
}

export function getDomainsDomainNameObjectTypesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: Parameters<ReturnType<typeof client.domains>['object-types']['get']>[0],
) {
  return {
    queryKey: computed(() => getDomainsDomainNameObjectTypesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .domains(toValue(params))
        ['object-types'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDomainsDomainNameObjectTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.domains>['object-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['object-types']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['object-types']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['object-types']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDomainsDomainNameObjectTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.domains>['object-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDomainsDomainNameObjectTypesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .domains(toValue(params))
          ['object-types'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutDomainsDomainNameProfilesObjectsMutationKey() {
  return ['domains', '/domains/{DomainName}/profiles/objects', 'PUT'] as const
}

export function getPutDomainsDomainNameProfilesObjectsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['objects']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['objects']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.domains>['profiles']['objects']['put']>[0]
      options?: Parameters<ReturnType<typeof client.domains>['profiles']['objects']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDomainsDomainNameProfilesObjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .domains(toValue(params))
        .profiles.objects.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDomainsDomainNameProfilesObjects<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['objects']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['objects']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.domains>['profiles']['objects']['put']>[0]
            options?: Parameters<ReturnType<typeof client.domains>['profiles']['objects']['put']>[1]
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
  const mutationDefaults = getPutDomainsDomainNameProfilesObjectsMutationOptions<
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

export function getPostDomainsDomainNameProfilesObjectsMutationKey() {
  return ['domains', '/domains/{DomainName}/profiles/objects', 'POST'] as const
}

export function getPostDomainsDomainNameProfilesObjectsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['objects']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['objects']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.domains>['profiles']['objects']['post']>[0]
      options?: Parameters<ReturnType<typeof client.domains>['profiles']['objects']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomainsDomainNameProfilesObjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .domains(toValue(params))
        .profiles.objects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDomainsDomainNameProfilesObjects<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['objects']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['objects']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.domains>['profiles']['objects']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.domains>['profiles']['objects']['post']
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
  const mutationDefaults = getPostDomainsDomainNameProfilesObjectsMutationOptions<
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

export function getTagsResourceArnQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
) {
  return ['tags', '/tags/{resourceArn}', toValue(params)] as const
}

export function getTagsResourceArnQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsResourceArnQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagsResourceArnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagsResourceArnQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tags(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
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
  const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDomainsDomainNameWorkflowsMutationKey() {
  return ['domains', '/domains/{DomainName}/workflows', 'POST'] as const
}

export function getPostDomainsDomainNameWorkflowsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['workflows']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domains>['workflows']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.domains>['workflows']['post']>[0]
      options?: Parameters<ReturnType<typeof client.domains>['workflows']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomainsDomainNameWorkflowsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.domains(toValue(params)).workflows.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDomainsDomainNameWorkflows<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['workflows']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['workflows']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.domains>['workflows']['post']>[0]
            options?: Parameters<ReturnType<typeof client.domains>['workflows']['post']>[1]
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
  const mutationDefaults = getPostDomainsDomainNameWorkflowsMutationOptions<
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

export function getPostDomainsDomainNameProfilesObjectsMergeMutationKey() {
  return ['domains', '/domains/{DomainName}/profiles/objects/merge', 'POST'] as const
}

export function getPostDomainsDomainNameProfilesObjectsMergeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.domains>['profiles']['objects']['merge']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.domains>['profiles']['objects']['merge']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.domains>['profiles']['objects']['merge']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.domains>['profiles']['objects']['merge']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomainsDomainNameProfilesObjectsMergeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .domains(toValue(params))
        .profiles.objects.merge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDomainsDomainNameProfilesObjectsMerge<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.domains>['profiles']['objects']['merge']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.domains>['profiles']['objects']['merge']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.domains>['profiles']['objects']['merge']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.domains>['profiles']['objects']['merge']['post']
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
  const mutationDefaults = getPostDomainsDomainNameProfilesObjectsMergeMutationOptions<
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

export function getPostDomainsDomainNameProfilesSearchMutationKey() {
  return ['domains', '/domains/{DomainName}/profiles/search', 'POST'] as const
}

export function getPostDomainsDomainNameProfilesSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.domains>['profiles']['search']['post']>[0]
      options?: Parameters<ReturnType<typeof client.domains>['profiles']['search']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomainsDomainNameProfilesSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .domains(toValue(params))
        .profiles.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDomainsDomainNameProfilesSearch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.domains>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.domains>['profiles']['search']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.domains>['profiles']['search']['post']>[0]
            options?: Parameters<ReturnType<typeof client.domains>['profiles']['search']['post']>[1]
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
  const mutationDefaults = getPostDomainsDomainNameProfilesSearchMutationOptions<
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
