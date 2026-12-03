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

export function getAccountsKey() {
  return ['accounts'] as const
}

export function getActionTargetsKey() {
  return ['actionTargets'] as const
}

export function getAdministratorKey() {
  return ['administrator'] as const
}

export function getAssociationsKey() {
  return ['associations'] as const
}

export function getAssociationsSecurityControlIdKey() {
  return ['associations#SecurityControlId'] as const
}

export function getFindingAggregatorKey() {
  return ['findingAggregator'] as const
}

export function getFindingsKey() {
  return ['findings'] as const
}

export function getInsightsKey() {
  return ['insights'] as const
}

export function getInvitationsKey() {
  return ['invitations'] as const
}

export function getMasterKey() {
  return ['master'] as const
}

export function getMembersKey() {
  return ['members'] as const
}

export function getOrganizationKey() {
  return ['organization'] as const
}

export function getProductSubscriptionsKey() {
  return ['productSubscriptions'] as const
}

export function getProductsKey() {
  return ['products'] as const
}

export function getSecurityControlsKey() {
  return ['securityControls'] as const
}

export function getStandardsKey() {
  return ['standards'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getAdministratorQueryKey() {
  return ['administrator', '/administrator'] as const
}

export function getAdministratorQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.administrator.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.administrator.get>>['error'], null>,
>(options?: Parameters<typeof client.administrator.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.administrator.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdministratorQueryKey>
  >({
    queryKey: getAdministratorQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.administrator.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdministrator<
  TData = Extract<Awaited<ReturnType<typeof client.administrator.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.administrator.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.administrator.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdministratorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.administrator.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdministratorQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdministrator<
  TData = Extract<Awaited<ReturnType<typeof client.administrator.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.administrator.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.administrator.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdministratorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.administrator.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdministratorQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAdministratorMutationKey() {
  return ['administrator', '/administrator', 'POST'] as const
}

export function getPostAdministratorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.administrator.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.administrator.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.administrator.post>[0]
      options?: Parameters<typeof client.administrator.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdministratorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.administrator.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdministrator<
  TError = Exclude<Awaited<ReturnType<typeof client.administrator.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.administrator.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.administrator.post>[0]
          options?: Parameters<typeof client.administrator.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdministratorMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMasterQueryKey() {
  return ['master', '/master'] as const
}

export function getMasterQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.master.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.master.get>>['error'], null>,
>(options?: Parameters<typeof client.master.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.master.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMasterQueryKey>
  >({
    queryKey: getMasterQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.master.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMaster<
  TData = Extract<Awaited<ReturnType<typeof client.master.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.master.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.master.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMasterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.master.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMasterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMaster<
  TData = Extract<Awaited<ReturnType<typeof client.master.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.master.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.master.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMasterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.master.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMasterQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMasterMutationKey() {
  return ['master', '/master', 'POST'] as const
}

export function getPostMasterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.master.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.master.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.master.post>[0]
      options?: Parameters<typeof client.master.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMasterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.master.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMaster<
  TError = Exclude<Awaited<ReturnType<typeof client.master.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.master.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.master.post>[0]
          options?: Parameters<typeof client.master.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMasterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostStandardsDeregisterMutationKey() {
  return ['standards', '/standards/deregister', 'POST'] as const
}

export function getPostStandardsDeregisterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.standards.deregister.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.standards.deregister.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.standards.deregister.post>[0]
      options?: Parameters<typeof client.standards.deregister.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStandardsDeregisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.standards.deregister.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStandardsDeregister<
  TError = Exclude<Awaited<ReturnType<typeof client.standards.deregister.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.standards.deregister.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.standards.deregister.post>[0]
          options?: Parameters<typeof client.standards.deregister.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStandardsDeregisterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostStandardsRegisterMutationKey() {
  return ['standards', '/standards/register', 'POST'] as const
}

export function getPostStandardsRegisterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.standards.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.standards.register.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.standards.register.post>[0]
      options?: Parameters<typeof client.standards.register.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStandardsRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.standards.register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStandardsRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.standards.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.standards.register.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.standards.register.post>[0]
          options?: Parameters<typeof client.standards.register.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStandardsRegisterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSecurityControlsBatchGetMutationKey() {
  return ['securityControls', '/securityControls/batchGet', 'POST'] as const
}

export function getPostSecurityControlsBatchGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.securityControls.batchGet.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.securityControls.batchGet.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.securityControls.batchGet.post>[0]
      options?: Parameters<typeof client.securityControls.batchGet.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSecurityControlsBatchGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.securityControls.batchGet.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSecurityControlsBatchGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.securityControls.batchGet.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.securityControls.batchGet.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.securityControls.batchGet.post>[0]
          options?: Parameters<typeof client.securityControls.batchGet.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSecurityControlsBatchGetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAssociationsBatchGetMutationKey() {
  return ['associations', '/associations/batchGet', 'POST'] as const
}

export function getPostAssociationsBatchGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.associations.batchGet.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.associations.batchGet.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.associations.batchGet.post>[0]
      options?: Parameters<typeof client.associations.batchGet.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssociationsBatchGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.associations.batchGet.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAssociationsBatchGet<
  TError = Exclude<Awaited<ReturnType<typeof client.associations.batchGet.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.associations.batchGet.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.associations.batchGet.post>[0]
          options?: Parameters<typeof client.associations.batchGet.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAssociationsBatchGetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostFindingsImportMutationKey() {
  return ['findings', '/findings/import', 'POST'] as const
}

export function getPostFindingsImportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.findings.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.findings.import.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.findings.import.post>[0]
      options?: Parameters<typeof client.findings.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFindingsImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.findings.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFindingsImport<
  TError = Exclude<Awaited<ReturnType<typeof client.findings.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.findings.import.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.findings.import.post>[0]
          options?: Parameters<typeof client.findings.import.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFindingsImportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchFindingsBatchupdateMutationKey() {
  return ['findings', '/findings/batchupdate', 'PATCH'] as const
}

export function getPatchFindingsBatchupdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.findings.batchupdate.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.findings.batchupdate.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.findings.batchupdate.patch>[0]
      options?: Parameters<typeof client.findings.batchupdate.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFindingsBatchupdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.findings.batchupdate.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchFindingsBatchupdate<
  TError = Exclude<Awaited<ReturnType<typeof client.findings.batchupdate.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.findings.batchupdate.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.findings.batchupdate.patch>[0]
          options?: Parameters<typeof client.findings.batchupdate.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchFindingsBatchupdateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchAssociationsMutationKey() {
  return ['associations', '/associations', 'PATCH'] as const
}

export function getPatchAssociationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.associations.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.associations.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.associations.patch>[0]
      options?: Parameters<typeof client.associations.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAssociationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.associations.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAssociations<
  TError = Exclude<Awaited<ReturnType<typeof client.associations.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.associations.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.associations.patch>[0]
          options?: Parameters<typeof client.associations.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAssociationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostActionTargetsMutationKey() {
  return ['actionTargets', '/actionTargets', 'POST'] as const
}

export function getPostActionTargetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.actionTargets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.actionTargets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.actionTargets.post>[0]
      options?: Parameters<typeof client.actionTargets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionTargetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.actionTargets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionTargets<
  TError = Exclude<Awaited<ReturnType<typeof client.actionTargets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.actionTargets.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.actionTargets.post>[0]
          options?: Parameters<typeof client.actionTargets.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionTargetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostFindingAggregatorCreateMutationKey() {
  return ['findingAggregator', '/findingAggregator/create', 'POST'] as const
}

export function getPostFindingAggregatorCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.findingAggregator.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.findingAggregator.create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.findingAggregator.create.post>[0]
      options?: Parameters<typeof client.findingAggregator.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFindingAggregatorCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.findingAggregator.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFindingAggregatorCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.findingAggregator.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.findingAggregator.create.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.findingAggregator.create.post>[0]
          options?: Parameters<typeof client.findingAggregator.create.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFindingAggregatorCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInsightsMutationKey() {
  return ['insights', '/insights', 'POST'] as const
}

export function getPostInsightsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.insights.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.insights.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.insights.post>[0]
      options?: Parameters<typeof client.insights.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInsightsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.insights.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInsights<
  TError = Exclude<Awaited<ReturnType<typeof client.insights.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.insights.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.insights.post>[0]
          options?: Parameters<typeof client.insights.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInsightsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMembersQueryKey(options?: Parameters<typeof client.members.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['members', '/members', keyArgs] as const
}

export function getMembersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.members.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.members.get>>['error'], null>,
>(options?: Parameters<typeof client.members.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.members.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMembersQueryKey>
  >({
    queryKey: getMembersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.members.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMembers<
  TData = Extract<Awaited<ReturnType<typeof client.members.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.members.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.members.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.members.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMembersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMembers<
  TData = Extract<Awaited<ReturnType<typeof client.members.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.members.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.members.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMembersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.members.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMembersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMembersMutationKey() {
  return ['members', '/members', 'POST'] as const
}

export function getPostMembersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.members.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.members.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.members.post>[0]
      options?: Parameters<typeof client.members.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMembers<
  TError = Exclude<Awaited<ReturnType<typeof client.members.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.members.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.members.post>[0]
          options?: Parameters<typeof client.members.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMembersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostInvitationsDeclineMutationKey() {
  return ['invitations', '/invitations/decline', 'POST'] as const
}

export function getPostInvitationsDeclineMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.decline.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.invitations.decline.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.invitations.decline.post>[0]
      options?: Parameters<typeof client.invitations.decline.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvitationsDeclineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invitations.decline.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInvitationsDecline<
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.decline.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.invitations.decline.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.invitations.decline.post>[0]
          options?: Parameters<typeof client.invitations.decline.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInvitationsDeclineMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteActionTargetsActionTargetArnMutationKey() {
  return ['actionTargets', '/actionTargets/{ActionTargetArn}', 'DELETE'] as const
}

export function getDeleteActionTargetsActionTargetArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actionTargets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.actionTargets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.actionTargets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.actionTargets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.actionTargets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteActionTargetsActionTargetArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.actionTargets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteActionTargetsActionTargetArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actionTargets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.actionTargets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.actionTargets>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.actionTargets>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.actionTargets>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteActionTargetsActionTargetArnMutationOptions<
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

export function getPatchActionTargetsActionTargetArnMutationKey() {
  return ['actionTargets', '/actionTargets/{ActionTargetArn}', 'PATCH'] as const
}

export function getPatchActionTargetsActionTargetArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actionTargets>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.actionTargets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.actionTargets>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.actionTargets>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.actionTargets>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchActionTargetsActionTargetArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.actionTargets(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchActionTargetsActionTargetArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.actionTargets>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.actionTargets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.actionTargets>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.actionTargets>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.actionTargets>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchActionTargetsActionTargetArnMutationOptions<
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

export function getDeleteFindingAggregatorDeleteFindingAggregatorArnMutationKey() {
  return [
    'findingAggregator',
    '/findingAggregator/delete/{FindingAggregatorArn}',
    'DELETE',
  ] as const
}

export function getDeleteFindingAggregatorDeleteFindingAggregatorArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.findingAggregator.delete>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.findingAggregator.delete>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.findingAggregator.delete>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.findingAggregator.delete>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.findingAggregator.delete>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteFindingAggregatorDeleteFindingAggregatorArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.findingAggregator.delete(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteFindingAggregatorDeleteFindingAggregatorArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.findingAggregator.delete>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.findingAggregator.delete>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.findingAggregator.delete>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.findingAggregator.delete>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.findingAggregator.delete>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteFindingAggregatorDeleteFindingAggregatorArnMutationOptions<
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

export function getDeleteInsightsInsightArnMutationKey() {
  return ['insights', '/insights/{InsightArn}', 'DELETE'] as const
}

export function getDeleteInsightsInsightArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.insights>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.insights>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.insights>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.insights>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.insights>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteInsightsInsightArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.insights(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteInsightsInsightArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.insights>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.insights>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.insights>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.insights>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.insights>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteInsightsInsightArnMutationOptions<TError, TOnMutateResult>(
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

export function getPatchInsightsInsightArnMutationKey() {
  return ['insights', '/insights/{InsightArn}', 'PATCH'] as const
}

export function getPatchInsightsInsightArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.insights>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.insights>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.insights>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.insights>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.insights>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchInsightsInsightArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.insights(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchInsightsInsightArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.insights>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.insights>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.insights>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.insights>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.insights>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchInsightsInsightArnMutationOptions<TError, TOnMutateResult>(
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

export function getPostInvitationsDeleteMutationKey() {
  return ['invitations', '/invitations/delete', 'POST'] as const
}

export function getPostInvitationsDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.invitations.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.invitations.delete.post>[0]
      options?: Parameters<typeof client.invitations.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvitationsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invitations.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInvitationsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.invitations.delete.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.invitations.delete.post>[0]
          options?: Parameters<typeof client.invitations.delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInvitationsDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMembersDeleteMutationKey() {
  return ['members', '/members/delete', 'POST'] as const
}

export function getPostMembersDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.members.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.members.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.members.delete.post>[0]
      options?: Parameters<typeof client.members.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMembersDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.members.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMembersDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.members.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.members.delete.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.members.delete.post>[0]
          options?: Parameters<typeof client.members.delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMembersDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostActionTargetsGetMutationKey() {
  return ['actionTargets', '/actionTargets/get', 'POST'] as const
}

export function getPostActionTargetsGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.actionTargets.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.actionTargets.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.actionTargets.get.post>[0]
      options?: Parameters<typeof client.actionTargets.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionTargetsGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.actionTargets.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionTargetsGet<
  TError = Exclude<Awaited<ReturnType<typeof client.actionTargets.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.actionTargets.get.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.actionTargets.get.post>[0]
          options?: Parameters<typeof client.actionTargets.get.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionTargetsGetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAccountsQueryKey(options?: Parameters<typeof client.accounts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accounts', '/accounts', keyArgs] as const
}

export function getAccountsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(options?: Parameters<typeof client.accounts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountsQueryKey>
  >({
    queryKey: getAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccounts<
  TData = Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.accounts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAccountsMutationKey() {
  return ['accounts', '/accounts', 'POST'] as const
}

export function getPostAccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.accounts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.accounts.post>[0]
      options?: Parameters<typeof client.accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.accounts.post>[0]
          options?: Parameters<typeof client.accounts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAccountsMutationKey() {
  return ['accounts', '/accounts', 'DELETE'] as const
}

export function getDeleteAccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.accounts.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.accounts.delete>[0]
      options?: Parameters<typeof client.accounts.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.accounts.delete>[0]
          options?: Parameters<typeof client.accounts.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchAccountsMutationKey() {
  return ['accounts', '/accounts', 'PATCH'] as const
}

export function getPatchAccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.accounts.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.accounts.patch>[0]
      options?: Parameters<typeof client.accounts.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.accounts.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.accounts.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.accounts.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.accounts.patch>[0]
          options?: Parameters<typeof client.accounts.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrganizationConfigurationQueryKey() {
  return ['organization', '/organization/configuration'] as const
}

export function getOrganizationConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.organization.configuration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.organization.configuration.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.organization.configuration.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.organization.configuration.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationConfigurationQueryKey>
  >({
    queryKey: getOrganizationConfigurationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.organization.configuration.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationConfiguration<
  TData = Extract<
    Awaited<ReturnType<typeof client.organization.configuration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.organization.configuration.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.organization.configuration.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organization.configuration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrganizationConfigurationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrganizationConfiguration<
  TData = Extract<
    Awaited<ReturnType<typeof client.organization.configuration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.organization.configuration.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.organization.configuration.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organization.configuration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrganizationConfigurationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOrganizationConfigurationMutationKey() {
  return ['organization', '/organization/configuration', 'POST'] as const
}

export function getPostOrganizationConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.organization.configuration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.organization.configuration.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.organization.configuration.post>[0]
      options?: Parameters<typeof client.organization.configuration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organization.configuration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.organization.configuration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.organization.configuration.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.organization.configuration.post>[0]
          options?: Parameters<typeof client.organization.configuration.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrganizationConfigurationMutationOptions<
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

export function getProductsQueryKey(options?: Parameters<typeof client.products.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['products', '/products', keyArgs] as const
}

export function getProductsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.get>>['error'], null>,
>(options?: Parameters<typeof client.products.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProductsQueryKey>
  >({
    queryKey: getProductsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.products.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProducts<
  TData = Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.products.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProductsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProducts<
  TData = Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.products.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.products.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.products.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProductsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStandardsQueryKey(options?: Parameters<typeof client.standards.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['standards', '/standards', keyArgs] as const
}

export function getStandardsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.standards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.standards.get>>['error'], null>,
>(options?: Parameters<typeof client.standards.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.standards.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStandardsQueryKey>
  >({
    queryKey: getStandardsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.standards.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStandards<
  TData = Extract<Awaited<ReturnType<typeof client.standards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.standards.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.standards.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStandardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.standards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStandardsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStandards<
  TData = Extract<Awaited<ReturnType<typeof client.standards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.standards.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.standards.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStandardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.standards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStandardsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStandardsControlsStandardsSubscriptionArnQueryKey(
  params: Parameters<typeof client.standards.controls>[0],
  options?: Parameters<ReturnType<typeof client.standards.controls>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['standards', '/standards/controls/{StandardsSubscriptionArn}', params, keyArgs] as const
}

export function getStandardsControlsStandardsSubscriptionArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.standards.controls>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.standards.controls>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.standards.controls>[0],
  options?: Parameters<ReturnType<typeof client.standards.controls>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.standards.controls>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStandardsControlsStandardsSubscriptionArnQueryKey>
  >({
    queryKey: getStandardsControlsStandardsSubscriptionArnQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.standards
        .controls(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStandardsControlsStandardsSubscriptionArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.standards.controls>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.standards.controls>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.standards.controls>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.standards.controls>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStandardsControlsStandardsSubscriptionArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.standards.controls>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStandardsControlsStandardsSubscriptionArnQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStandardsControlsStandardsSubscriptionArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.standards.controls>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.standards.controls>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.standards.controls>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.standards.controls>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStandardsControlsStandardsSubscriptionArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.standards.controls>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStandardsControlsStandardsSubscriptionArnQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteProductSubscriptionsProductSubscriptionArnMutationKey() {
  return [
    'productSubscriptions',
    '/productSubscriptions/{ProductSubscriptionArn}',
    'DELETE',
  ] as const
}

export function getDeleteProductSubscriptionsProductSubscriptionArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.productSubscriptions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.productSubscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.productSubscriptions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.productSubscriptions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.productSubscriptions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteProductSubscriptionsProductSubscriptionArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.productSubscriptions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteProductSubscriptionsProductSubscriptionArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.productSubscriptions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.productSubscriptions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.productSubscriptions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.productSubscriptions>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.productSubscriptions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteProductSubscriptionsProductSubscriptionArnMutationOptions<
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

export function getPostOrganizationAdminDisableMutationKey() {
  return ['organization', '/organization/admin/disable', 'POST'] as const
}

export function getPostOrganizationAdminDisableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.organization.admin.disable.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.organization.admin.disable.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.organization.admin.disable.post>[0]
      options?: Parameters<typeof client.organization.admin.disable.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationAdminDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organization.admin.disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationAdminDisable<
  TError = Exclude<
    Awaited<ReturnType<typeof client.organization.admin.disable.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.organization.admin.disable.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.organization.admin.disable.post>[0]
          options?: Parameters<typeof client.organization.admin.disable.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrganizationAdminDisableMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAdministratorDisassociateMutationKey() {
  return ['administrator', '/administrator/disassociate', 'POST'] as const
}

export function getPostAdministratorDisassociateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.administrator.disassociate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.administrator.disassociate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.administrator.disassociate.post>[0]
      options?: Parameters<typeof client.administrator.disassociate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdministratorDisassociateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.administrator.disassociate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdministratorDisassociate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.administrator.disassociate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.administrator.disassociate.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.administrator.disassociate.post>[0]
          options?: Parameters<typeof client.administrator.disassociate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdministratorDisassociateMutationOptions<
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

export function getPostMasterDisassociateMutationKey() {
  return ['master', '/master/disassociate', 'POST'] as const
}

export function getPostMasterDisassociateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.master.disassociate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.master.disassociate.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.master.disassociate.post>[0]
      options?: Parameters<typeof client.master.disassociate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMasterDisassociateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.master.disassociate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMasterDisassociate<
  TError = Exclude<Awaited<ReturnType<typeof client.master.disassociate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.master.disassociate.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.master.disassociate.post>[0]
          options?: Parameters<typeof client.master.disassociate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMasterDisassociateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMembersDisassociateMutationKey() {
  return ['members', '/members/disassociate', 'POST'] as const
}

export function getPostMembersDisassociateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.members.disassociate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.members.disassociate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.members.disassociate.post>[0]
      options?: Parameters<typeof client.members.disassociate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMembersDisassociateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.members.disassociate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMembersDisassociate<
  TError = Exclude<Awaited<ReturnType<typeof client.members.disassociate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.members.disassociate.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.members.disassociate.post>[0]
          options?: Parameters<typeof client.members.disassociate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMembersDisassociateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getProductSubscriptionsQueryKey(
  options?: Parameters<typeof client.productSubscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['productSubscriptions', '/productSubscriptions', keyArgs] as const
}

export function getProductSubscriptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.productSubscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.productSubscriptions.get>>['error'], null>,
>(options?: Parameters<typeof client.productSubscriptions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.productSubscriptions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProductSubscriptionsQueryKey>
  >({
    queryKey: getProductSubscriptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.productSubscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useProductSubscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.productSubscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.productSubscriptions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.productSubscriptions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProductSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.productSubscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getProductSubscriptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseProductSubscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.productSubscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.productSubscriptions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.productSubscriptions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getProductSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.productSubscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getProductSubscriptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostProductSubscriptionsMutationKey() {
  return ['productSubscriptions', '/productSubscriptions', 'POST'] as const
}

export function getPostProductSubscriptionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.productSubscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.productSubscriptions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.productSubscriptions.post>[0]
      options?: Parameters<typeof client.productSubscriptions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProductSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.productSubscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProductSubscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.productSubscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.productSubscriptions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.productSubscriptions.post>[0]
          options?: Parameters<typeof client.productSubscriptions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProductSubscriptionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOrganizationAdminEnableMutationKey() {
  return ['organization', '/organization/admin/enable', 'POST'] as const
}

export function getPostOrganizationAdminEnableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.organization.admin.enable.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.organization.admin.enable.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.organization.admin.enable.post>[0]
      options?: Parameters<typeof client.organization.admin.enable.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrganizationAdminEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.organization.admin.enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrganizationAdminEnable<
  TError = Exclude<
    Awaited<ReturnType<typeof client.organization.admin.enable.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.organization.admin.enable.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.organization.admin.enable.post>[0]
          options?: Parameters<typeof client.organization.admin.enable.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrganizationAdminEnableMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostStandardsGetMutationKey() {
  return ['standards', '/standards/get', 'POST'] as const
}

export function getPostStandardsGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.standards.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.standards.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.standards.get.post>[0]
      options?: Parameters<typeof client.standards.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStandardsGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.standards.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStandardsGet<
  TError = Exclude<Awaited<ReturnType<typeof client.standards.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.standards.get.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.standards.get.post>[0]
          options?: Parameters<typeof client.standards.get.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostStandardsGetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFindingAggregatorGetFindingAggregatorArnQueryKey(
  params: Parameters<typeof client.findingAggregator.get>[0],
) {
  return ['findingAggregator', '/findingAggregator/get/{FindingAggregatorArn}', params] as const
}

export function getFindingAggregatorGetFindingAggregatorArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.findingAggregator.get>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.findingAggregator.get>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.findingAggregator.get>[0],
  options?: Parameters<ReturnType<typeof client.findingAggregator.get>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.findingAggregator.get>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFindingAggregatorGetFindingAggregatorArnQueryKey>
  >({
    queryKey: getFindingAggregatorGetFindingAggregatorArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.findingAggregator
        .get(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFindingAggregatorGetFindingAggregatorArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.findingAggregator.get>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.findingAggregator.get>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.findingAggregator.get>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.findingAggregator.get>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFindingAggregatorGetFindingAggregatorArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.findingAggregator.get>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getFindingAggregatorGetFindingAggregatorArnQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFindingAggregatorGetFindingAggregatorArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.findingAggregator.get>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.findingAggregator.get>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.findingAggregator.get>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.findingAggregator.get>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFindingAggregatorGetFindingAggregatorArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.findingAggregator.get>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getFindingAggregatorGetFindingAggregatorArnQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostFindingsMutationKey() {
  return ['findings', '/findings', 'POST'] as const
}

export function getPostFindingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.findings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.findings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.findings.post>[0]
      options?: Parameters<typeof client.findings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFindingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.findings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFindings<
  TError = Exclude<Awaited<ReturnType<typeof client.findings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.findings.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.findings.post>[0]
          options?: Parameters<typeof client.findings.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFindingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchFindingsMutationKey() {
  return ['findings', '/findings', 'PATCH'] as const
}

export function getPatchFindingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.findings.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.findings.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.findings.patch>[0]
      options?: Parameters<typeof client.findings.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFindingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.findings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchFindings<
  TError = Exclude<Awaited<ReturnType<typeof client.findings.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.findings.patch>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.findings.patch>[0]
          options?: Parameters<typeof client.findings.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchFindingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInsightsResultsInsightArnQueryKey(
  params: Parameters<typeof client.insights.results>[0],
) {
  return ['insights', '/insights/results/{InsightArn}', params] as const
}

export function getInsightsResultsInsightArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.insights.results>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.insights.results>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.insights.results>[0],
  options?: Parameters<ReturnType<typeof client.insights.results>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.insights.results>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInsightsResultsInsightArnQueryKey>
  >({
    queryKey: getInsightsResultsInsightArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.insights
        .results(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useInsightsResultsInsightArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.insights.results>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.insights.results>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.insights.results>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.insights.results>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInsightsResultsInsightArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.insights.results>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getInsightsResultsInsightArnQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInsightsResultsInsightArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.insights.results>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.insights.results>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.insights.results>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.insights.results>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInsightsResultsInsightArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.insights.results>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInsightsResultsInsightArnQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostInsightsGetMutationKey() {
  return ['insights', '/insights/get', 'POST'] as const
}

export function getPostInsightsGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.insights.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.insights.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.insights.get.post>[0]
      options?: Parameters<typeof client.insights.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInsightsGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.insights.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInsightsGet<
  TError = Exclude<Awaited<ReturnType<typeof client.insights.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.insights.get.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.insights.get.post>[0]
          options?: Parameters<typeof client.insights.get.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInsightsGetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInvitationsCountQueryKey() {
  return ['invitations', '/invitations/count'] as const
}

export function getInvitationsCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.invitations.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.count.get>>['error'], null>,
>(options?: Parameters<typeof client.invitations.count.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.invitations.count.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInvitationsCountQueryKey>
  >({
    queryKey: getInvitationsCountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.invitations.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInvitationsCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.invitations.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.invitations.count.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInvitationsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.invitations.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInvitationsCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInvitationsCount<
  TData = Extract<
    Awaited<ReturnType<typeof client.invitations.count.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.invitations.count.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInvitationsCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.invitations.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInvitationsCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostMembersGetMutationKey() {
  return ['members', '/members/get', 'POST'] as const
}

export function getPostMembersGetMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.members.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.members.get.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.members.get.post>[0]
      options?: Parameters<typeof client.members.get.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMembersGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.members.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMembersGet<
  TError = Exclude<Awaited<ReturnType<typeof client.members.get.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.members.get.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.members.get.post>[0]
          options?: Parameters<typeof client.members.get.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMembersGetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMembersInviteMutationKey() {
  return ['members', '/members/invite', 'POST'] as const
}

export function getPostMembersInviteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.members.invite.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.members.invite.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.members.invite.post>[0]
      options?: Parameters<typeof client.members.invite.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMembersInviteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.members.invite.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMembersInvite<
  TError = Exclude<Awaited<ReturnType<typeof client.members.invite.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.members.invite.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.members.invite.post>[0]
          options?: Parameters<typeof client.members.invite.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMembersInviteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFindingAggregatorListQueryKey(
  options?: Parameters<typeof client.findingAggregator.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['findingAggregator', '/findingAggregator/list', keyArgs] as const
}

export function getFindingAggregatorListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.findingAggregator.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.findingAggregator.list.get>>['error'], null>,
>(options?: Parameters<typeof client.findingAggregator.list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.findingAggregator.list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFindingAggregatorListQueryKey>
  >({
    queryKey: getFindingAggregatorListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.findingAggregator.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFindingAggregatorList<
  TData = Extract<
    Awaited<ReturnType<typeof client.findingAggregator.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.findingAggregator.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.findingAggregator.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFindingAggregatorListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.findingAggregator.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFindingAggregatorListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFindingAggregatorList<
  TData = Extract<
    Awaited<ReturnType<typeof client.findingAggregator.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.findingAggregator.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.findingAggregator.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFindingAggregatorListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.findingAggregator.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFindingAggregatorListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getInvitationsQueryKey(options?: Parameters<typeof client.invitations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['invitations', '/invitations', keyArgs] as const
}

export function getInvitationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.invitations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.get>>['error'], null>,
>(options?: Parameters<typeof client.invitations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.invitations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInvitationsQueryKey>
  >({
    queryKey: getInvitationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.invitations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInvitations<
  TData = Extract<Awaited<ReturnType<typeof client.invitations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.invitations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.invitations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInvitationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInvitations<
  TData = Extract<Awaited<ReturnType<typeof client.invitations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invitations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.invitations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.invitations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInvitationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOrganizationAdminQueryKey(
  options?: Parameters<typeof client.organization.admin.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organization', '/organization/admin', keyArgs] as const
}

export function getOrganizationAdminQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.organization.admin.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organization.admin.get>>['error'], null>,
>(options?: Parameters<typeof client.organization.admin.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.organization.admin.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrganizationAdminQueryKey>
  >({
    queryKey: getOrganizationAdminQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.organization.admin.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrganizationAdmin<
  TData = Extract<
    Awaited<ReturnType<typeof client.organization.admin.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organization.admin.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.organization.admin.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationAdminQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organization.admin.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrganizationAdminQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrganizationAdmin<
  TData = Extract<
    Awaited<ReturnType<typeof client.organization.admin.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.organization.admin.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.organization.admin.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrganizationAdminQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.organization.admin.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrganizationAdminQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSecurityControlsDefinitionsQueryKey(
  options?: Parameters<typeof client.securityControls.definitions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['securityControls', '/securityControls/definitions', keyArgs] as const
}

export function getSecurityControlsDefinitionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.securityControls.definitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.securityControls.definitions.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.securityControls.definitions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.securityControls.definitions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSecurityControlsDefinitionsQueryKey>
  >({
    queryKey: getSecurityControlsDefinitionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.securityControls.definitions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSecurityControlsDefinitions<
  TData = Extract<
    Awaited<ReturnType<typeof client.securityControls.definitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.securityControls.definitions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.securityControls.definitions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSecurityControlsDefinitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.securityControls.definitions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSecurityControlsDefinitionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSecurityControlsDefinitions<
  TData = Extract<
    Awaited<ReturnType<typeof client.securityControls.definitions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.securityControls.definitions.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.securityControls.definitions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSecurityControlsDefinitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.securityControls.definitions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSecurityControlsDefinitionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAssociationsSecurityControlIdQueryKey(
  options: Parameters<(typeof client)['associations#SecurityControlId']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['associations#SecurityControlId', '/associations#SecurityControlId', keyArgs] as const
}

export function getAssociationsSecurityControlIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['associations#SecurityControlId']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['associations#SecurityControlId']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['associations#SecurityControlId']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['associations#SecurityControlId']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAssociationsSecurityControlIdQueryKey>
  >({
    queryKey: getAssociationsSecurityControlIdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['associations#SecurityControlId'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAssociationsSecurityControlId<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['associations#SecurityControlId']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['associations#SecurityControlId']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['associations#SecurityControlId']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssociationsSecurityControlIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['associations#SecurityControlId']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAssociationsSecurityControlIdQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAssociationsSecurityControlId<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['associations#SecurityControlId']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['associations#SecurityControlId']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['associations#SecurityControlId']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAssociationsSecurityControlIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['associations#SecurityControlId']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAssociationsSecurityControlIdQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTagsResourceArnQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{ResourceArn}', params] as const
}

export function getTagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsResourceArnQueryKey>
  >({
    queryKey: getTagsResourceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{ResourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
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
      const { data, error } = await client.tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: Omit<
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

export function getPatchFindingAggregatorUpdateMutationKey() {
  return ['findingAggregator', '/findingAggregator/update', 'PATCH'] as const
}

export function getPatchFindingAggregatorUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.findingAggregator.update.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.findingAggregator.update.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.findingAggregator.update.patch>[0]
      options?: Parameters<typeof client.findingAggregator.update.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchFindingAggregatorUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.findingAggregator.update.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchFindingAggregatorUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.findingAggregator.update.patch>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.findingAggregator.update.patch>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.findingAggregator.update.patch>[0]
          options?: Parameters<typeof client.findingAggregator.update.patch>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchFindingAggregatorUpdateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchStandardsControlStandardsControlArnMutationKey() {
  return ['standards', '/standards/control/{StandardsControlArn}', 'PATCH'] as const
}

export function getPatchStandardsControlStandardsControlArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.standards.control>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.standards.control>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.standards.control>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.standards.control>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.standards.control>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchStandardsControlStandardsControlArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.standards.control(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchStandardsControlStandardsControlArn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.standards.control>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.standards.control>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.standards.control>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.standards.control>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.standards.control>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchStandardsControlStandardsControlArnMutationOptions<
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
