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

export function getActionAbortEnvironmentUpdateKey() {
  return ['#Action=AbortEnvironmentUpdate'] as const
}

export function getActionApplyEnvironmentManagedActionKey() {
  return ['#Action=ApplyEnvironmentManagedAction'] as const
}

export function getActionAssociateEnvironmentOperationsRoleKey() {
  return ['#Action=AssociateEnvironmentOperationsRole'] as const
}

export function getActionCheckDNSAvailabilityKey() {
  return ['#Action=CheckDNSAvailability'] as const
}

export function getActionComposeEnvironmentsKey() {
  return ['#Action=ComposeEnvironments'] as const
}

export function getActionCreateApplicationKey() {
  return ['#Action=CreateApplication'] as const
}

export function getActionCreateApplicationVersionKey() {
  return ['#Action=CreateApplicationVersion'] as const
}

export function getActionCreateConfigurationTemplateKey() {
  return ['#Action=CreateConfigurationTemplate'] as const
}

export function getActionCreateEnvironmentKey() {
  return ['#Action=CreateEnvironment'] as const
}

export function getActionCreatePlatformVersionKey() {
  return ['#Action=CreatePlatformVersion'] as const
}

export function getActionCreateStorageLocationKey() {
  return ['#Action=CreateStorageLocation'] as const
}

export function getActionDeleteApplicationKey() {
  return ['#Action=DeleteApplication'] as const
}

export function getActionDeleteApplicationVersionKey() {
  return ['#Action=DeleteApplicationVersion'] as const
}

export function getActionDeleteConfigurationTemplateKey() {
  return ['#Action=DeleteConfigurationTemplate'] as const
}

export function getActionDeleteEnvironmentConfigurationKey() {
  return ['#Action=DeleteEnvironmentConfiguration'] as const
}

export function getActionDeletePlatformVersionKey() {
  return ['#Action=DeletePlatformVersion'] as const
}

export function getActionDescribeAccountAttributesKey() {
  return ['#Action=DescribeAccountAttributes'] as const
}

export function getActionDescribeApplicationVersionsKey() {
  return ['#Action=DescribeApplicationVersions'] as const
}

export function getActionDescribeApplicationsKey() {
  return ['#Action=DescribeApplications'] as const
}

export function getActionDescribeConfigurationOptionsKey() {
  return ['#Action=DescribeConfigurationOptions'] as const
}

export function getActionDescribeConfigurationSettingsKey() {
  return ['#Action=DescribeConfigurationSettings'] as const
}

export function getActionDescribeEnvironmentHealthKey() {
  return ['#Action=DescribeEnvironmentHealth'] as const
}

export function getActionDescribeEnvironmentManagedActionHistoryKey() {
  return ['#Action=DescribeEnvironmentManagedActionHistory'] as const
}

export function getActionDescribeEnvironmentManagedActionsKey() {
  return ['#Action=DescribeEnvironmentManagedActions'] as const
}

export function getActionDescribeEnvironmentResourcesKey() {
  return ['#Action=DescribeEnvironmentResources'] as const
}

export function getActionDescribeEnvironmentsKey() {
  return ['#Action=DescribeEnvironments'] as const
}

export function getActionDescribeEventsKey() {
  return ['#Action=DescribeEvents'] as const
}

export function getActionDescribeInstancesHealthKey() {
  return ['#Action=DescribeInstancesHealth'] as const
}

export function getActionDescribePlatformVersionKey() {
  return ['#Action=DescribePlatformVersion'] as const
}

export function getActionDisassociateEnvironmentOperationsRoleKey() {
  return ['#Action=DisassociateEnvironmentOperationsRole'] as const
}

export function getActionListAvailableSolutionStacksKey() {
  return ['#Action=ListAvailableSolutionStacks'] as const
}

export function getActionListPlatformBranchesKey() {
  return ['#Action=ListPlatformBranches'] as const
}

export function getActionListPlatformVersionsKey() {
  return ['#Action=ListPlatformVersions'] as const
}

export function getActionListTagsForResourceKey() {
  return ['#Action=ListTagsForResource'] as const
}

export function getActionRebuildEnvironmentKey() {
  return ['#Action=RebuildEnvironment'] as const
}

export function getActionRequestEnvironmentInfoKey() {
  return ['#Action=RequestEnvironmentInfo'] as const
}

export function getActionRestartAppServerKey() {
  return ['#Action=RestartAppServer'] as const
}

export function getActionRetrieveEnvironmentInfoKey() {
  return ['#Action=RetrieveEnvironmentInfo'] as const
}

export function getActionSwapEnvironmentCNAMEsKey() {
  return ['#Action=SwapEnvironmentCNAMEs'] as const
}

export function getActionTerminateEnvironmentKey() {
  return ['#Action=TerminateEnvironment'] as const
}

export function getActionUpdateApplicationKey() {
  return ['#Action=UpdateApplication'] as const
}

export function getActionUpdateApplicationResourceLifecycleKey() {
  return ['#Action=UpdateApplicationResourceLifecycle'] as const
}

export function getActionUpdateApplicationVersionKey() {
  return ['#Action=UpdateApplicationVersion'] as const
}

export function getActionUpdateConfigurationTemplateKey() {
  return ['#Action=UpdateConfigurationTemplate'] as const
}

export function getActionUpdateEnvironmentKey() {
  return ['#Action=UpdateEnvironment'] as const
}

export function getActionUpdateTagsForResourceKey() {
  return ['#Action=UpdateTagsForResource'] as const
}

export function getActionValidateConfigurationSettingsKey() {
  return ['#Action=ValidateConfigurationSettings'] as const
}

export function getActionAbortEnvironmentUpdateQueryKey(
  options: Parameters<(typeof client)['#Action=AbortEnvironmentUpdate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=AbortEnvironmentUpdate', '/#Action=AbortEnvironmentUpdate', keyArgs] as const
}

export function getActionAbortEnvironmentUpdateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AbortEnvironmentUpdate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AbortEnvironmentUpdate']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=AbortEnvironmentUpdate']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AbortEnvironmentUpdate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionAbortEnvironmentUpdateQueryKey>
  >({
    queryKey: getActionAbortEnvironmentUpdateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=AbortEnvironmentUpdate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionAbortEnvironmentUpdate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AbortEnvironmentUpdate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AbortEnvironmentUpdate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AbortEnvironmentUpdate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAbortEnvironmentUpdateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AbortEnvironmentUpdate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionAbortEnvironmentUpdateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionAbortEnvironmentUpdate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AbortEnvironmentUpdate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AbortEnvironmentUpdate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AbortEnvironmentUpdate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAbortEnvironmentUpdateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AbortEnvironmentUpdate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionAbortEnvironmentUpdateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionAbortEnvironmentUpdateMutationKey() {
  return ['#Action=AbortEnvironmentUpdate', '/#Action=AbortEnvironmentUpdate', 'POST'] as const
}

export function getPostActionAbortEnvironmentUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AbortEnvironmentUpdate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AbortEnvironmentUpdate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=AbortEnvironmentUpdate']['post']>[0]
      options: Parameters<(typeof client)['#Action=AbortEnvironmentUpdate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionAbortEnvironmentUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=AbortEnvironmentUpdate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionAbortEnvironmentUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AbortEnvironmentUpdate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AbortEnvironmentUpdate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=AbortEnvironmentUpdate']['post']>[0]
          options: Parameters<(typeof client)['#Action=AbortEnvironmentUpdate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionAbortEnvironmentUpdateMutationOptions<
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

export function getActionApplyEnvironmentManagedActionQueryKey(
  options: Parameters<(typeof client)['#Action=ApplyEnvironmentManagedAction']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ApplyEnvironmentManagedAction',
    '/#Action=ApplyEnvironmentManagedAction',
    keyArgs,
  ] as const
}

export function getActionApplyEnvironmentManagedActionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ApplyEnvironmentManagedAction']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ApplyEnvironmentManagedAction']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ApplyEnvironmentManagedAction']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ApplyEnvironmentManagedAction']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionApplyEnvironmentManagedActionQueryKey>
  >({
    queryKey: getActionApplyEnvironmentManagedActionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ApplyEnvironmentManagedAction'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionApplyEnvironmentManagedAction<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ApplyEnvironmentManagedAction']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ApplyEnvironmentManagedAction']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ApplyEnvironmentManagedAction']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionApplyEnvironmentManagedActionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ApplyEnvironmentManagedAction']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionApplyEnvironmentManagedActionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionApplyEnvironmentManagedAction<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ApplyEnvironmentManagedAction']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ApplyEnvironmentManagedAction']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ApplyEnvironmentManagedAction']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionApplyEnvironmentManagedActionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ApplyEnvironmentManagedAction']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionApplyEnvironmentManagedActionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionApplyEnvironmentManagedActionMutationKey() {
  return [
    '#Action=ApplyEnvironmentManagedAction',
    '/#Action=ApplyEnvironmentManagedAction',
    'POST',
  ] as const
}

export function getPostActionApplyEnvironmentManagedActionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ApplyEnvironmentManagedAction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ApplyEnvironmentManagedAction']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ApplyEnvironmentManagedAction']['post']>[0]
      options: Parameters<(typeof client)['#Action=ApplyEnvironmentManagedAction']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionApplyEnvironmentManagedActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ApplyEnvironmentManagedAction'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionApplyEnvironmentManagedAction<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ApplyEnvironmentManagedAction']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ApplyEnvironmentManagedAction']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ApplyEnvironmentManagedAction']['post']>[0]
          options: Parameters<(typeof client)['#Action=ApplyEnvironmentManagedAction']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionApplyEnvironmentManagedActionMutationOptions<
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

export function getActionAssociateEnvironmentOperationsRoleQueryKey(
  options: Parameters<(typeof client)['#Action=AssociateEnvironmentOperationsRole']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=AssociateEnvironmentOperationsRole',
    '/#Action=AssociateEnvironmentOperationsRole',
    keyArgs,
  ] as const
}

export function getActionAssociateEnvironmentOperationsRoleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AssociateEnvironmentOperationsRole']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=AssociateEnvironmentOperationsRole']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=AssociateEnvironmentOperationsRole']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AssociateEnvironmentOperationsRole']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionAssociateEnvironmentOperationsRoleQueryKey>
  >({
    queryKey: getActionAssociateEnvironmentOperationsRoleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=AssociateEnvironmentOperationsRole'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionAssociateEnvironmentOperationsRole<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AssociateEnvironmentOperationsRole']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=AssociateEnvironmentOperationsRole']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AssociateEnvironmentOperationsRole']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAssociateEnvironmentOperationsRoleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AssociateEnvironmentOperationsRole']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionAssociateEnvironmentOperationsRoleQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionAssociateEnvironmentOperationsRole<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AssociateEnvironmentOperationsRole']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=AssociateEnvironmentOperationsRole']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AssociateEnvironmentOperationsRole']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAssociateEnvironmentOperationsRoleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AssociateEnvironmentOperationsRole']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionAssociateEnvironmentOperationsRoleQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionAssociateEnvironmentOperationsRoleMutationKey() {
  return [
    '#Action=AssociateEnvironmentOperationsRole',
    '/#Action=AssociateEnvironmentOperationsRole',
    'POST',
  ] as const
}

export function getPostActionAssociateEnvironmentOperationsRoleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=AssociateEnvironmentOperationsRole']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AssociateEnvironmentOperationsRole']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=AssociateEnvironmentOperationsRole']['post']>[0]
      options: Parameters<(typeof client)['#Action=AssociateEnvironmentOperationsRole']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionAssociateEnvironmentOperationsRoleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=AssociateEnvironmentOperationsRole'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionAssociateEnvironmentOperationsRole<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=AssociateEnvironmentOperationsRole']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=AssociateEnvironmentOperationsRole']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=AssociateEnvironmentOperationsRole']['post']>[0]
          options: Parameters<
            (typeof client)['#Action=AssociateEnvironmentOperationsRole']['post']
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
  const mutationDefaults = getPostActionAssociateEnvironmentOperationsRoleMutationOptions<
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

export function getActionCheckDNSAvailabilityQueryKey(
  options: Parameters<(typeof client)['#Action=CheckDNSAvailability']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CheckDNSAvailability', '/#Action=CheckDNSAvailability', keyArgs] as const
}

export function getActionCheckDNSAvailabilityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CheckDNSAvailability']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CheckDNSAvailability']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CheckDNSAvailability']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CheckDNSAvailability']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCheckDNSAvailabilityQueryKey>
  >({
    queryKey: getActionCheckDNSAvailabilityQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CheckDNSAvailability'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCheckDNSAvailability<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CheckDNSAvailability']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CheckDNSAvailability']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CheckDNSAvailability']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCheckDNSAvailabilityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CheckDNSAvailability']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionCheckDNSAvailabilityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionCheckDNSAvailability<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CheckDNSAvailability']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CheckDNSAvailability']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CheckDNSAvailability']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCheckDNSAvailabilityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CheckDNSAvailability']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionCheckDNSAvailabilityQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionCheckDNSAvailabilityMutationKey() {
  return ['#Action=CheckDNSAvailability', '/#Action=CheckDNSAvailability', 'POST'] as const
}

export function getPostActionCheckDNSAvailabilityMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CheckDNSAvailability']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CheckDNSAvailability']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CheckDNSAvailability']['post']>[0]
      options: Parameters<(typeof client)['#Action=CheckDNSAvailability']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCheckDNSAvailabilityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CheckDNSAvailability'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCheckDNSAvailability<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CheckDNSAvailability']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CheckDNSAvailability']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CheckDNSAvailability']['post']>[0]
          options: Parameters<(typeof client)['#Action=CheckDNSAvailability']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCheckDNSAvailabilityMutationOptions<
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

export function getActionComposeEnvironmentsQueryKey(
  options: Parameters<(typeof client)['#Action=ComposeEnvironments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ComposeEnvironments', '/#Action=ComposeEnvironments', keyArgs] as const
}

export function getActionComposeEnvironmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ComposeEnvironments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ComposeEnvironments']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ComposeEnvironments']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ComposeEnvironments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionComposeEnvironmentsQueryKey>
  >({
    queryKey: getActionComposeEnvironmentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ComposeEnvironments'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionComposeEnvironments<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ComposeEnvironments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ComposeEnvironments']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ComposeEnvironments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionComposeEnvironmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ComposeEnvironments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionComposeEnvironmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionComposeEnvironments<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ComposeEnvironments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ComposeEnvironments']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ComposeEnvironments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionComposeEnvironmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ComposeEnvironments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionComposeEnvironmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionComposeEnvironmentsMutationKey() {
  return ['#Action=ComposeEnvironments', '/#Action=ComposeEnvironments', 'POST'] as const
}

export function getPostActionComposeEnvironmentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ComposeEnvironments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ComposeEnvironments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ComposeEnvironments']['post']>[0]
      options: Parameters<(typeof client)['#Action=ComposeEnvironments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionComposeEnvironmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ComposeEnvironments'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionComposeEnvironments<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ComposeEnvironments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ComposeEnvironments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ComposeEnvironments']['post']>[0]
          options: Parameters<(typeof client)['#Action=ComposeEnvironments']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionComposeEnvironmentsMutationOptions<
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

export function getActionCreateApplicationQueryKey(
  options: Parameters<(typeof client)['#Action=CreateApplication']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateApplication', '/#Action=CreateApplication', keyArgs] as const
}

export function getActionCreateApplicationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateApplication']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateApplication']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateApplication']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateApplication']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateApplicationQueryKey>
  >({
    queryKey: getActionCreateApplicationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateApplication'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateApplication<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateApplication']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateApplication']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateApplication']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateApplicationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateApplication']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionCreateApplicationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionCreateApplication<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateApplication']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateApplication']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateApplication']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateApplicationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateApplication']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionCreateApplicationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionCreateApplicationMutationKey() {
  return ['#Action=CreateApplication', '/#Action=CreateApplication', 'POST'] as const
}

export function getPostActionCreateApplicationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateApplication']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateApplication']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateApplication']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateApplication']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateApplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateApplication'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateApplication<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateApplication']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateApplication']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateApplication']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateApplication']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateApplicationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCreateApplicationVersionQueryKey(
  options: Parameters<(typeof client)['#Action=CreateApplicationVersion']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateApplicationVersion', '/#Action=CreateApplicationVersion', keyArgs] as const
}

export function getActionCreateApplicationVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateApplicationVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateApplicationVersion']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateApplicationVersion']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateApplicationVersion']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateApplicationVersionQueryKey>
  >({
    queryKey: getActionCreateApplicationVersionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateApplicationVersion'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateApplicationVersion<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateApplicationVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateApplicationVersion']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateApplicationVersion']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateApplicationVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateApplicationVersion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionCreateApplicationVersionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionCreateApplicationVersion<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateApplicationVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateApplicationVersion']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateApplicationVersion']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateApplicationVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateApplicationVersion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionCreateApplicationVersionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionCreateApplicationVersionMutationKey() {
  return ['#Action=CreateApplicationVersion', '/#Action=CreateApplicationVersion', 'POST'] as const
}

export function getPostActionCreateApplicationVersionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateApplicationVersion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateApplicationVersion']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateApplicationVersion']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateApplicationVersion']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateApplicationVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateApplicationVersion'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateApplicationVersion<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateApplicationVersion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateApplicationVersion']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateApplicationVersion']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateApplicationVersion']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateApplicationVersionMutationOptions<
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

export function getActionCreateConfigurationTemplateQueryKey(
  options: Parameters<(typeof client)['#Action=CreateConfigurationTemplate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=CreateConfigurationTemplate',
    '/#Action=CreateConfigurationTemplate',
    keyArgs,
  ] as const
}

export function getActionCreateConfigurationTemplateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationTemplate']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateConfigurationTemplate']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationTemplate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateConfigurationTemplateQueryKey>
  >({
    queryKey: getActionCreateConfigurationTemplateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateConfigurationTemplate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateConfigurationTemplate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationTemplate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationTemplate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateConfigurationTemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateConfigurationTemplate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionCreateConfigurationTemplateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionCreateConfigurationTemplate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationTemplate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationTemplate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateConfigurationTemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateConfigurationTemplate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionCreateConfigurationTemplateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionCreateConfigurationTemplateMutationKey() {
  return [
    '#Action=CreateConfigurationTemplate',
    '/#Action=CreateConfigurationTemplate',
    'POST',
  ] as const
}

export function getPostActionCreateConfigurationTemplateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationTemplate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationTemplate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateConfigurationTemplate']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateConfigurationTemplate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateConfigurationTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateConfigurationTemplate'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateConfigurationTemplate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationTemplate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateConfigurationTemplate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateConfigurationTemplate']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateConfigurationTemplate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateConfigurationTemplateMutationOptions<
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

export function getActionCreateEnvironmentQueryKey(
  options: Parameters<(typeof client)['#Action=CreateEnvironment']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateEnvironment', '/#Action=CreateEnvironment', keyArgs] as const
}

export function getActionCreateEnvironmentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateEnvironment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateEnvironment']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateEnvironment']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateEnvironment']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateEnvironmentQueryKey>
  >({
    queryKey: getActionCreateEnvironmentQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateEnvironment'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateEnvironment<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateEnvironment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateEnvironment']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateEnvironment']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateEnvironmentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateEnvironment']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionCreateEnvironmentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionCreateEnvironment<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateEnvironment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateEnvironment']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateEnvironment']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateEnvironmentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateEnvironment']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionCreateEnvironmentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionCreateEnvironmentMutationKey() {
  return ['#Action=CreateEnvironment', '/#Action=CreateEnvironment', 'POST'] as const
}

export function getPostActionCreateEnvironmentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateEnvironment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateEnvironment']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateEnvironment']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateEnvironment']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateEnvironmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateEnvironment'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateEnvironment<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateEnvironment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateEnvironment']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateEnvironment']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateEnvironment']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateEnvironmentMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCreatePlatformVersionQueryKey(
  options: Parameters<(typeof client)['#Action=CreatePlatformVersion']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreatePlatformVersion', '/#Action=CreatePlatformVersion', keyArgs] as const
}

export function getActionCreatePlatformVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreatePlatformVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreatePlatformVersion']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreatePlatformVersion']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreatePlatformVersion']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreatePlatformVersionQueryKey>
  >({
    queryKey: getActionCreatePlatformVersionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreatePlatformVersion'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreatePlatformVersion<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreatePlatformVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreatePlatformVersion']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreatePlatformVersion']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreatePlatformVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreatePlatformVersion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionCreatePlatformVersionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionCreatePlatformVersion<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreatePlatformVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreatePlatformVersion']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreatePlatformVersion']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreatePlatformVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreatePlatformVersion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionCreatePlatformVersionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionCreatePlatformVersionMutationKey() {
  return ['#Action=CreatePlatformVersion', '/#Action=CreatePlatformVersion', 'POST'] as const
}

export function getPostActionCreatePlatformVersionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreatePlatformVersion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreatePlatformVersion']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreatePlatformVersion']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreatePlatformVersion']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreatePlatformVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreatePlatformVersion'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreatePlatformVersion<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreatePlatformVersion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreatePlatformVersion']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreatePlatformVersion']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreatePlatformVersion']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreatePlatformVersionMutationOptions<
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

export function getActionCreateStorageLocationQueryKey(
  options: Parameters<(typeof client)['#Action=CreateStorageLocation']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateStorageLocation', '/#Action=CreateStorageLocation', keyArgs] as const
}

export function getActionCreateStorageLocationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateStorageLocation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateStorageLocation']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateStorageLocation']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateStorageLocation']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateStorageLocationQueryKey>
  >({
    queryKey: getActionCreateStorageLocationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateStorageLocation'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateStorageLocation<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateStorageLocation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateStorageLocation']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateStorageLocation']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateStorageLocationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateStorageLocation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionCreateStorageLocationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionCreateStorageLocation<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateStorageLocation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateStorageLocation']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateStorageLocation']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateStorageLocationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateStorageLocation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionCreateStorageLocationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionCreateStorageLocationMutationKey() {
  return ['#Action=CreateStorageLocation', '/#Action=CreateStorageLocation', 'POST'] as const
}

export function getPostActionCreateStorageLocationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateStorageLocation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateStorageLocation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['#Action=CreateStorageLocation']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateStorageLocation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateStorageLocationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateStorageLocation'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateStorageLocation<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateStorageLocation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateStorageLocation']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['#Action=CreateStorageLocation']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateStorageLocation']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateStorageLocationMutationOptions<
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

export function getActionDeleteApplicationQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteApplication']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteApplication', '/#Action=DeleteApplication', keyArgs] as const
}

export function getActionDeleteApplicationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteApplication']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteApplication']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteApplication']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteApplication']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteApplicationQueryKey>
  >({
    queryKey: getActionDeleteApplicationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteApplication'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteApplication<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteApplication']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteApplication']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteApplication']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteApplicationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteApplication']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDeleteApplicationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDeleteApplication<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteApplication']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteApplication']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteApplication']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteApplicationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteApplication']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDeleteApplicationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDeleteApplicationMutationKey() {
  return ['#Action=DeleteApplication', '/#Action=DeleteApplication', 'POST'] as const
}

export function getPostActionDeleteApplicationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteApplication']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteApplication']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteApplication']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteApplication']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteApplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteApplication'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteApplication<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteApplication']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteApplication']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteApplication']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteApplication']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteApplicationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteApplicationVersionQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteApplicationVersion']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteApplicationVersion', '/#Action=DeleteApplicationVersion', keyArgs] as const
}

export function getActionDeleteApplicationVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteApplicationVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteApplicationVersion']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteApplicationVersion']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteApplicationVersion']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteApplicationVersionQueryKey>
  >({
    queryKey: getActionDeleteApplicationVersionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteApplicationVersion'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteApplicationVersion<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteApplicationVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteApplicationVersion']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteApplicationVersion']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteApplicationVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteApplicationVersion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDeleteApplicationVersionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDeleteApplicationVersion<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteApplicationVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteApplicationVersion']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteApplicationVersion']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteApplicationVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteApplicationVersion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDeleteApplicationVersionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDeleteApplicationVersionMutationKey() {
  return ['#Action=DeleteApplicationVersion', '/#Action=DeleteApplicationVersion', 'POST'] as const
}

export function getPostActionDeleteApplicationVersionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteApplicationVersion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteApplicationVersion']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteApplicationVersion']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteApplicationVersion']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteApplicationVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteApplicationVersion'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteApplicationVersion<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteApplicationVersion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteApplicationVersion']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteApplicationVersion']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteApplicationVersion']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteApplicationVersionMutationOptions<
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

export function getActionDeleteConfigurationTemplateQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteConfigurationTemplate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DeleteConfigurationTemplate',
    '/#Action=DeleteConfigurationTemplate',
    keyArgs,
  ] as const
}

export function getActionDeleteConfigurationTemplateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationTemplate']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteConfigurationTemplate']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationTemplate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteConfigurationTemplateQueryKey>
  >({
    queryKey: getActionDeleteConfigurationTemplateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteConfigurationTemplate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteConfigurationTemplate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationTemplate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationTemplate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteConfigurationTemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteConfigurationTemplate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDeleteConfigurationTemplateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDeleteConfigurationTemplate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationTemplate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationTemplate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteConfigurationTemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteConfigurationTemplate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDeleteConfigurationTemplateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDeleteConfigurationTemplateMutationKey() {
  return [
    '#Action=DeleteConfigurationTemplate',
    '/#Action=DeleteConfigurationTemplate',
    'POST',
  ] as const
}

export function getPostActionDeleteConfigurationTemplateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationTemplate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationTemplate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteConfigurationTemplate']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteConfigurationTemplate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteConfigurationTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteConfigurationTemplate'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteConfigurationTemplate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationTemplate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteConfigurationTemplate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteConfigurationTemplate']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteConfigurationTemplate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteConfigurationTemplateMutationOptions<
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

export function getActionDeleteEnvironmentConfigurationQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteEnvironmentConfiguration']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DeleteEnvironmentConfiguration',
    '/#Action=DeleteEnvironmentConfiguration',
    keyArgs,
  ] as const
}

export function getActionDeleteEnvironmentConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEnvironmentConfiguration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEnvironmentConfiguration']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteEnvironmentConfiguration']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteEnvironmentConfiguration']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteEnvironmentConfigurationQueryKey>
  >({
    queryKey: getActionDeleteEnvironmentConfigurationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteEnvironmentConfiguration'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteEnvironmentConfiguration<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEnvironmentConfiguration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEnvironmentConfiguration']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteEnvironmentConfiguration']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteEnvironmentConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteEnvironmentConfiguration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDeleteEnvironmentConfigurationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDeleteEnvironmentConfiguration<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEnvironmentConfiguration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEnvironmentConfiguration']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteEnvironmentConfiguration']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteEnvironmentConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteEnvironmentConfiguration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDeleteEnvironmentConfigurationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDeleteEnvironmentConfigurationMutationKey() {
  return [
    '#Action=DeleteEnvironmentConfiguration',
    '/#Action=DeleteEnvironmentConfiguration',
    'POST',
  ] as const
}

export function getPostActionDeleteEnvironmentConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEnvironmentConfiguration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteEnvironmentConfiguration']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteEnvironmentConfiguration']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteEnvironmentConfiguration']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteEnvironmentConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteEnvironmentConfiguration'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteEnvironmentConfiguration<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteEnvironmentConfiguration']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteEnvironmentConfiguration']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteEnvironmentConfiguration']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteEnvironmentConfiguration']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteEnvironmentConfigurationMutationOptions<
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

export function getActionDeletePlatformVersionQueryKey(
  options: Parameters<(typeof client)['#Action=DeletePlatformVersion']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeletePlatformVersion', '/#Action=DeletePlatformVersion', keyArgs] as const
}

export function getActionDeletePlatformVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeletePlatformVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeletePlatformVersion']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeletePlatformVersion']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeletePlatformVersion']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeletePlatformVersionQueryKey>
  >({
    queryKey: getActionDeletePlatformVersionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeletePlatformVersion'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeletePlatformVersion<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeletePlatformVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeletePlatformVersion']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeletePlatformVersion']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeletePlatformVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeletePlatformVersion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDeletePlatformVersionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDeletePlatformVersion<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeletePlatformVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeletePlatformVersion']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeletePlatformVersion']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeletePlatformVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeletePlatformVersion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDeletePlatformVersionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDeletePlatformVersionMutationKey() {
  return ['#Action=DeletePlatformVersion', '/#Action=DeletePlatformVersion', 'POST'] as const
}

export function getPostActionDeletePlatformVersionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeletePlatformVersion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeletePlatformVersion']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeletePlatformVersion']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeletePlatformVersion']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeletePlatformVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeletePlatformVersion'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeletePlatformVersion<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeletePlatformVersion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeletePlatformVersion']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeletePlatformVersion']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeletePlatformVersion']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeletePlatformVersionMutationOptions<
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

export function getActionDescribeAccountAttributesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeAccountAttributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeAccountAttributes',
    '/#Action=DescribeAccountAttributes',
    keyArgs,
  ] as const
}

export function getActionDescribeAccountAttributesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeAccountAttributes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeAccountAttributesQueryKey>
  >({
    queryKey: getActionDescribeAccountAttributesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeAccountAttributes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeAccountAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeAccountAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeAccountAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeAccountAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeAccountAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeAccountAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeAccountAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeAccountAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeAccountAttributesMutationKey() {
  return [
    '#Action=DescribeAccountAttributes',
    '/#Action=DescribeAccountAttributes',
    'POST',
  ] as const
}

export function getPostActionDescribeAccountAttributesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['#Action=DescribeAccountAttributes']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeAccountAttributes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeAccountAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeAccountAttributes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeAccountAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeAccountAttributes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['#Action=DescribeAccountAttributes']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeAccountAttributes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeAccountAttributesMutationOptions<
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

export function getActionDescribeApplicationVersionsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeApplicationVersions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeApplicationVersions',
    '/#Action=DescribeApplicationVersions',
    keyArgs,
  ] as const
}

export function getActionDescribeApplicationVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeApplicationVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeApplicationVersions']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeApplicationVersions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeApplicationVersions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeApplicationVersionsQueryKey>
  >({
    queryKey: getActionDescribeApplicationVersionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeApplicationVersions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeApplicationVersions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeApplicationVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeApplicationVersions']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeApplicationVersions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeApplicationVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeApplicationVersions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeApplicationVersionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeApplicationVersions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeApplicationVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeApplicationVersions']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeApplicationVersions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeApplicationVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeApplicationVersions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeApplicationVersionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeApplicationVersionsMutationKey() {
  return [
    '#Action=DescribeApplicationVersions',
    '/#Action=DescribeApplicationVersions',
    'POST',
  ] as const
}

export function getPostActionDescribeApplicationVersionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeApplicationVersions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeApplicationVersions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeApplicationVersions']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeApplicationVersions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeApplicationVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeApplicationVersions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeApplicationVersions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeApplicationVersions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeApplicationVersions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeApplicationVersions']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeApplicationVersions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeApplicationVersionsMutationOptions<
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

export function getActionDescribeApplicationsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeApplications']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeApplications', '/#Action=DescribeApplications', keyArgs] as const
}

export function getActionDescribeApplicationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeApplications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeApplications']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeApplications']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeApplications']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeApplicationsQueryKey>
  >({
    queryKey: getActionDescribeApplicationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeApplications'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeApplications<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeApplications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeApplications']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeApplications']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeApplicationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeApplications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDescribeApplicationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDescribeApplications<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeApplications']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeApplications']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeApplications']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeApplicationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeApplications']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDescribeApplicationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDescribeApplicationsMutationKey() {
  return ['#Action=DescribeApplications', '/#Action=DescribeApplications', 'POST'] as const
}

export function getPostActionDescribeApplicationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeApplications']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeApplications']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeApplications']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeApplications']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeApplicationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeApplications'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeApplications<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeApplications']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeApplications']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeApplications']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeApplications']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeApplicationsMutationOptions<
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

export function getActionDescribeConfigurationOptionsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeConfigurationOptions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeConfigurationOptions',
    '/#Action=DescribeConfigurationOptions',
    keyArgs,
  ] as const
}

export function getActionDescribeConfigurationOptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationOptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationOptions']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeConfigurationOptions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationOptions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeConfigurationOptionsQueryKey>
  >({
    queryKey: getActionDescribeConfigurationOptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeConfigurationOptions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeConfigurationOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationOptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationOptions']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationOptions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeConfigurationOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeConfigurationOptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeConfigurationOptionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeConfigurationOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationOptions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationOptions']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationOptions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeConfigurationOptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeConfigurationOptions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeConfigurationOptionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeConfigurationOptionsMutationKey() {
  return [
    '#Action=DescribeConfigurationOptions',
    '/#Action=DescribeConfigurationOptions',
    'POST',
  ] as const
}

export function getPostActionDescribeConfigurationOptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationOptions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationOptions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeConfigurationOptions']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeConfigurationOptions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeConfigurationOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeConfigurationOptions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeConfigurationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationOptions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationOptions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeConfigurationOptions']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeConfigurationOptions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeConfigurationOptionsMutationOptions<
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

export function getActionDescribeConfigurationSettingsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeConfigurationSettings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeConfigurationSettings',
    '/#Action=DescribeConfigurationSettings',
    keyArgs,
  ] as const
}

export function getActionDescribeConfigurationSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationSettings']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeConfigurationSettings']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationSettings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeConfigurationSettingsQueryKey>
  >({
    queryKey: getActionDescribeConfigurationSettingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeConfigurationSettings'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeConfigurationSettings<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationSettings']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationSettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeConfigurationSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeConfigurationSettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeConfigurationSettingsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeConfigurationSettings<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationSettings']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationSettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeConfigurationSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeConfigurationSettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeConfigurationSettingsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeConfigurationSettingsMutationKey() {
  return [
    '#Action=DescribeConfigurationSettings',
    '/#Action=DescribeConfigurationSettings',
    'POST',
  ] as const
}

export function getPostActionDescribeConfigurationSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationSettings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationSettings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeConfigurationSettings']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeConfigurationSettings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeConfigurationSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeConfigurationSettings'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeConfigurationSettings<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationSettings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeConfigurationSettings']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeConfigurationSettings']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeConfigurationSettings']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeConfigurationSettingsMutationOptions<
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

export function getActionDescribeEnvironmentHealthQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeEnvironmentHealth']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeEnvironmentHealth',
    '/#Action=DescribeEnvironmentHealth',
    keyArgs,
  ] as const
}

export function getActionDescribeEnvironmentHealthQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironmentHealth']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironmentHealth']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeEnvironmentHealth']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironmentHealth']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeEnvironmentHealthQueryKey>
  >({
    queryKey: getActionDescribeEnvironmentHealthQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeEnvironmentHealth'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeEnvironmentHealth<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironmentHealth']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironmentHealth']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironmentHealth']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeEnvironmentHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeEnvironmentHealth']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeEnvironmentHealthQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeEnvironmentHealth<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironmentHealth']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironmentHealth']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironmentHealth']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeEnvironmentHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeEnvironmentHealth']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeEnvironmentHealthQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeEnvironmentHealthMutationKey() {
  return [
    '#Action=DescribeEnvironmentHealth',
    '/#Action=DescribeEnvironmentHealth',
    'POST',
  ] as const
}

export function getPostActionDescribeEnvironmentHealthMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironmentHealth']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironmentHealth']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeEnvironmentHealth']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeEnvironmentHealth']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeEnvironmentHealthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeEnvironmentHealth'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeEnvironmentHealth<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironmentHealth']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironmentHealth']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeEnvironmentHealth']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeEnvironmentHealth']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeEnvironmentHealthMutationOptions<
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

export function getActionDescribeEnvironmentManagedActionHistoryQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeEnvironmentManagedActionHistory']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeEnvironmentManagedActionHistory',
    '/#Action=DescribeEnvironmentManagedActionHistory',
    keyArgs,
  ] as const
}

export function getActionDescribeEnvironmentManagedActionHistoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironmentManagedActionHistory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeEnvironmentManagedActionHistory']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<(typeof client)['#Action=DescribeEnvironmentManagedActionHistory']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=DescribeEnvironmentManagedActionHistory']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeEnvironmentManagedActionHistoryQueryKey>
  >({
    queryKey: getActionDescribeEnvironmentManagedActionHistoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeEnvironmentManagedActionHistory'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeEnvironmentManagedActionHistory<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironmentManagedActionHistory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeEnvironmentManagedActionHistory']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=DescribeEnvironmentManagedActionHistory']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeEnvironmentManagedActionHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['#Action=DescribeEnvironmentManagedActionHistory']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeEnvironmentManagedActionHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeEnvironmentManagedActionHistory<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironmentManagedActionHistory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeEnvironmentManagedActionHistory']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=DescribeEnvironmentManagedActionHistory']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeEnvironmentManagedActionHistoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['#Action=DescribeEnvironmentManagedActionHistory']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeEnvironmentManagedActionHistoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeEnvironmentManagedActionHistoryMutationKey() {
  return [
    '#Action=DescribeEnvironmentManagedActionHistory',
    '/#Action=DescribeEnvironmentManagedActionHistory',
    'POST',
  ] as const
}

export function getPostActionDescribeEnvironmentManagedActionHistoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeEnvironmentManagedActionHistory']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=DescribeEnvironmentManagedActionHistory']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#Action=DescribeEnvironmentManagedActionHistory']['post']
      >[0]
      options: Parameters<
        (typeof client)['#Action=DescribeEnvironmentManagedActionHistory']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeEnvironmentManagedActionHistoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeEnvironmentManagedActionHistory'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeEnvironmentManagedActionHistory<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeEnvironmentManagedActionHistory']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=DescribeEnvironmentManagedActionHistory']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#Action=DescribeEnvironmentManagedActionHistory']['post']
          >[0]
          options: Parameters<
            (typeof client)['#Action=DescribeEnvironmentManagedActionHistory']['post']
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
  const mutationDefaults = getPostActionDescribeEnvironmentManagedActionHistoryMutationOptions<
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

export function getActionDescribeEnvironmentManagedActionsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeEnvironmentManagedActions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeEnvironmentManagedActions',
    '/#Action=DescribeEnvironmentManagedActions',
    keyArgs,
  ] as const
}

export function getActionDescribeEnvironmentManagedActionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironmentManagedActions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeEnvironmentManagedActions']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeEnvironmentManagedActions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironmentManagedActions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeEnvironmentManagedActionsQueryKey>
  >({
    queryKey: getActionDescribeEnvironmentManagedActionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeEnvironmentManagedActions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeEnvironmentManagedActions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironmentManagedActions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeEnvironmentManagedActions']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironmentManagedActions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeEnvironmentManagedActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeEnvironmentManagedActions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeEnvironmentManagedActionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeEnvironmentManagedActions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironmentManagedActions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeEnvironmentManagedActions']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironmentManagedActions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeEnvironmentManagedActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeEnvironmentManagedActions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeEnvironmentManagedActionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeEnvironmentManagedActionsMutationKey() {
  return [
    '#Action=DescribeEnvironmentManagedActions',
    '/#Action=DescribeEnvironmentManagedActions',
    'POST',
  ] as const
}

export function getPostActionDescribeEnvironmentManagedActionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeEnvironmentManagedActions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironmentManagedActions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeEnvironmentManagedActions']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeEnvironmentManagedActions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeEnvironmentManagedActionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeEnvironmentManagedActions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeEnvironmentManagedActions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeEnvironmentManagedActions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironmentManagedActions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeEnvironmentManagedActions']['post']>[0]
          options: Parameters<
            (typeof client)['#Action=DescribeEnvironmentManagedActions']['post']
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
  const mutationDefaults = getPostActionDescribeEnvironmentManagedActionsMutationOptions<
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

export function getActionDescribeEnvironmentResourcesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeEnvironmentResources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeEnvironmentResources',
    '/#Action=DescribeEnvironmentResources',
    keyArgs,
  ] as const
}

export function getActionDescribeEnvironmentResourcesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironmentResources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironmentResources']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeEnvironmentResources']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironmentResources']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeEnvironmentResourcesQueryKey>
  >({
    queryKey: getActionDescribeEnvironmentResourcesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeEnvironmentResources'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeEnvironmentResources<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironmentResources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironmentResources']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironmentResources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeEnvironmentResourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeEnvironmentResources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeEnvironmentResourcesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeEnvironmentResources<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironmentResources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironmentResources']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironmentResources']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeEnvironmentResourcesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeEnvironmentResources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeEnvironmentResourcesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeEnvironmentResourcesMutationKey() {
  return [
    '#Action=DescribeEnvironmentResources',
    '/#Action=DescribeEnvironmentResources',
    'POST',
  ] as const
}

export function getPostActionDescribeEnvironmentResourcesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironmentResources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironmentResources']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeEnvironmentResources']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeEnvironmentResources']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeEnvironmentResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeEnvironmentResources'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeEnvironmentResources<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironmentResources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironmentResources']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeEnvironmentResources']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeEnvironmentResources']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeEnvironmentResourcesMutationOptions<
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

export function getActionDescribeEnvironmentsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeEnvironments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeEnvironments', '/#Action=DescribeEnvironments', keyArgs] as const
}

export function getActionDescribeEnvironmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironments']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeEnvironments']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeEnvironmentsQueryKey>
  >({
    queryKey: getActionDescribeEnvironmentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeEnvironments'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeEnvironments<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironments']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeEnvironmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeEnvironments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDescribeEnvironmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDescribeEnvironments<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironments']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeEnvironmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeEnvironments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDescribeEnvironmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDescribeEnvironmentsMutationKey() {
  return ['#Action=DescribeEnvironments', '/#Action=DescribeEnvironments', 'POST'] as const
}

export function getPostActionDescribeEnvironmentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeEnvironments']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeEnvironments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeEnvironmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeEnvironments'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeEnvironments<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeEnvironments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeEnvironments']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeEnvironments']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeEnvironmentsMutationOptions<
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

export function getActionDescribeEventsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeEvents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeEvents', '/#Action=DescribeEvents', keyArgs] as const
}

export function getActionDescribeEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeEvents']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeEventsQueryKey>
  >({
    queryKey: getActionDescribeEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeEvents'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeEvents<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeEvents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDescribeEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDescribeEvents<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeEvents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDescribeEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDescribeEventsMutationKey() {
  return ['#Action=DescribeEvents', '/#Action=DescribeEvents', 'POST'] as const
}

export function getPostActionDescribeEventsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeEvents']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeEvents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeEvents'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeEvents<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeEvents']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeEvents']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeEvents']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeEventsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribeInstancesHealthQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeInstancesHealth']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeInstancesHealth', '/#Action=DescribeInstancesHealth', keyArgs] as const
}

export function getActionDescribeInstancesHealthQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeInstancesHealth']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeInstancesHealth']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeInstancesHealth']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeInstancesHealth']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeInstancesHealthQueryKey>
  >({
    queryKey: getActionDescribeInstancesHealthQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeInstancesHealth'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeInstancesHealth<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeInstancesHealth']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeInstancesHealth']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeInstancesHealth']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeInstancesHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeInstancesHealth']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeInstancesHealthQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeInstancesHealth<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeInstancesHealth']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeInstancesHealth']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeInstancesHealth']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeInstancesHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeInstancesHealth']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeInstancesHealthQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeInstancesHealthMutationKey() {
  return ['#Action=DescribeInstancesHealth', '/#Action=DescribeInstancesHealth', 'POST'] as const
}

export function getPostActionDescribeInstancesHealthMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeInstancesHealth']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeInstancesHealth']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeInstancesHealth']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeInstancesHealth']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeInstancesHealthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeInstancesHealth'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeInstancesHealth<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeInstancesHealth']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeInstancesHealth']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeInstancesHealth']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeInstancesHealth']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeInstancesHealthMutationOptions<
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

export function getActionDescribePlatformVersionQueryKey(
  options: Parameters<(typeof client)['#Action=DescribePlatformVersion']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribePlatformVersion', '/#Action=DescribePlatformVersion', keyArgs] as const
}

export function getActionDescribePlatformVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribePlatformVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribePlatformVersion']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribePlatformVersion']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribePlatformVersion']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribePlatformVersionQueryKey>
  >({
    queryKey: getActionDescribePlatformVersionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribePlatformVersion'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribePlatformVersion<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribePlatformVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribePlatformVersion']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribePlatformVersion']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribePlatformVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribePlatformVersion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribePlatformVersionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribePlatformVersion<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribePlatformVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribePlatformVersion']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribePlatformVersion']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribePlatformVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribePlatformVersion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribePlatformVersionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribePlatformVersionMutationKey() {
  return ['#Action=DescribePlatformVersion', '/#Action=DescribePlatformVersion', 'POST'] as const
}

export function getPostActionDescribePlatformVersionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribePlatformVersion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribePlatformVersion']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribePlatformVersion']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribePlatformVersion']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribePlatformVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribePlatformVersion'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribePlatformVersion<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribePlatformVersion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribePlatformVersion']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribePlatformVersion']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribePlatformVersion']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribePlatformVersionMutationOptions<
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

export function getActionDisassociateEnvironmentOperationsRoleQueryKey(
  options: Parameters<(typeof client)['#Action=DisassociateEnvironmentOperationsRole']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DisassociateEnvironmentOperationsRole',
    '/#Action=DisassociateEnvironmentOperationsRole',
    keyArgs,
  ] as const
}

export function getActionDisassociateEnvironmentOperationsRoleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DisassociateEnvironmentOperationsRole']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DisassociateEnvironmentOperationsRole']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DisassociateEnvironmentOperationsRole']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DisassociateEnvironmentOperationsRole']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDisassociateEnvironmentOperationsRoleQueryKey>
  >({
    queryKey: getActionDisassociateEnvironmentOperationsRoleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DisassociateEnvironmentOperationsRole'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDisassociateEnvironmentOperationsRole<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DisassociateEnvironmentOperationsRole']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DisassociateEnvironmentOperationsRole']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=DisassociateEnvironmentOperationsRole']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDisassociateEnvironmentOperationsRoleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DisassociateEnvironmentOperationsRole']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDisassociateEnvironmentOperationsRoleQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDisassociateEnvironmentOperationsRole<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DisassociateEnvironmentOperationsRole']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DisassociateEnvironmentOperationsRole']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=DisassociateEnvironmentOperationsRole']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDisassociateEnvironmentOperationsRoleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DisassociateEnvironmentOperationsRole']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDisassociateEnvironmentOperationsRoleQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDisassociateEnvironmentOperationsRoleMutationKey() {
  return [
    '#Action=DisassociateEnvironmentOperationsRole',
    '/#Action=DisassociateEnvironmentOperationsRole',
    'POST',
  ] as const
}

export function getPostActionDisassociateEnvironmentOperationsRoleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DisassociateEnvironmentOperationsRole']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DisassociateEnvironmentOperationsRole']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DisassociateEnvironmentOperationsRole']['post']>[0]
      options: Parameters<
        (typeof client)['#Action=DisassociateEnvironmentOperationsRole']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDisassociateEnvironmentOperationsRoleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DisassociateEnvironmentOperationsRole'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDisassociateEnvironmentOperationsRole<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DisassociateEnvironmentOperationsRole']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=DisassociateEnvironmentOperationsRole']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#Action=DisassociateEnvironmentOperationsRole']['post']
          >[0]
          options: Parameters<
            (typeof client)['#Action=DisassociateEnvironmentOperationsRole']['post']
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
  const mutationDefaults = getPostActionDisassociateEnvironmentOperationsRoleMutationOptions<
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

export function getActionListAvailableSolutionStacksQueryKey(
  options: Parameters<(typeof client)['#Action=ListAvailableSolutionStacks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ListAvailableSolutionStacks',
    '/#Action=ListAvailableSolutionStacks',
    keyArgs,
  ] as const
}

export function getActionListAvailableSolutionStacksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListAvailableSolutionStacks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListAvailableSolutionStacks']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListAvailableSolutionStacks']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListAvailableSolutionStacks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListAvailableSolutionStacksQueryKey>
  >({
    queryKey: getActionListAvailableSolutionStacksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListAvailableSolutionStacks'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListAvailableSolutionStacks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListAvailableSolutionStacks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListAvailableSolutionStacks']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListAvailableSolutionStacks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListAvailableSolutionStacksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListAvailableSolutionStacks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionListAvailableSolutionStacksQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionListAvailableSolutionStacks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListAvailableSolutionStacks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListAvailableSolutionStacks']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListAvailableSolutionStacks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListAvailableSolutionStacksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListAvailableSolutionStacks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionListAvailableSolutionStacksQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionListAvailableSolutionStacksMutationKey() {
  return [
    '#Action=ListAvailableSolutionStacks',
    '/#Action=ListAvailableSolutionStacks',
    'POST',
  ] as const
}

export function getPostActionListAvailableSolutionStacksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListAvailableSolutionStacks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListAvailableSolutionStacks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['#Action=ListAvailableSolutionStacks']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListAvailableSolutionStacks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListAvailableSolutionStacksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListAvailableSolutionStacks'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListAvailableSolutionStacks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListAvailableSolutionStacks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListAvailableSolutionStacks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['#Action=ListAvailableSolutionStacks']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListAvailableSolutionStacks']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListAvailableSolutionStacksMutationOptions<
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

export function getActionListPlatformBranchesQueryKey(
  options: Parameters<(typeof client)['#Action=ListPlatformBranches']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListPlatformBranches', '/#Action=ListPlatformBranches', keyArgs] as const
}

export function getActionListPlatformBranchesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListPlatformBranches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListPlatformBranches']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListPlatformBranches']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListPlatformBranches']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListPlatformBranchesQueryKey>
  >({
    queryKey: getActionListPlatformBranchesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListPlatformBranches'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListPlatformBranches<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListPlatformBranches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListPlatformBranches']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListPlatformBranches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListPlatformBranchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListPlatformBranches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionListPlatformBranchesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionListPlatformBranches<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListPlatformBranches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListPlatformBranches']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListPlatformBranches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListPlatformBranchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListPlatformBranches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionListPlatformBranchesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionListPlatformBranchesMutationKey() {
  return ['#Action=ListPlatformBranches', '/#Action=ListPlatformBranches', 'POST'] as const
}

export function getPostActionListPlatformBranchesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListPlatformBranches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListPlatformBranches']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListPlatformBranches']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListPlatformBranches']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListPlatformBranchesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListPlatformBranches'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListPlatformBranches<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListPlatformBranches']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListPlatformBranches']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListPlatformBranches']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListPlatformBranches']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListPlatformBranchesMutationOptions<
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

export function getActionListPlatformVersionsQueryKey(
  options: Parameters<(typeof client)['#Action=ListPlatformVersions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListPlatformVersions', '/#Action=ListPlatformVersions', keyArgs] as const
}

export function getActionListPlatformVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListPlatformVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListPlatformVersions']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListPlatformVersions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListPlatformVersions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListPlatformVersionsQueryKey>
  >({
    queryKey: getActionListPlatformVersionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListPlatformVersions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListPlatformVersions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListPlatformVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListPlatformVersions']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListPlatformVersions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListPlatformVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListPlatformVersions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionListPlatformVersionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionListPlatformVersions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListPlatformVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListPlatformVersions']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListPlatformVersions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListPlatformVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListPlatformVersions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionListPlatformVersionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionListPlatformVersionsMutationKey() {
  return ['#Action=ListPlatformVersions', '/#Action=ListPlatformVersions', 'POST'] as const
}

export function getPostActionListPlatformVersionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListPlatformVersions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListPlatformVersions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListPlatformVersions']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListPlatformVersions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListPlatformVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListPlatformVersions'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListPlatformVersions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListPlatformVersions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListPlatformVersions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListPlatformVersions']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListPlatformVersions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListPlatformVersionsMutationOptions<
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

export function getActionListTagsForResourceQueryKey(
  options: Parameters<(typeof client)['#Action=ListTagsForResource']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ListTagsForResource', '/#Action=ListTagsForResource', keyArgs] as const
}

export function getActionListTagsForResourceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListTagsForResource']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTagsForResource']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ListTagsForResource']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListTagsForResource']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionListTagsForResourceQueryKey>
  >({
    queryKey: getActionListTagsForResourceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ListTagsForResource'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionListTagsForResource<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListTagsForResource']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTagsForResource']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListTagsForResource']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListTagsForResourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListTagsForResource']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionListTagsForResourceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionListTagsForResource<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ListTagsForResource']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTagsForResource']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListTagsForResource']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionListTagsForResourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ListTagsForResource']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionListTagsForResourceQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionListTagsForResourceMutationKey() {
  return ['#Action=ListTagsForResource', '/#Action=ListTagsForResource', 'POST'] as const
}

export function getPostActionListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTagsForResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ListTagsForResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ListTagsForResource']['post']>[0]
      options: Parameters<(typeof client)['#Action=ListTagsForResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ListTagsForResource'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionListTagsForResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ListTagsForResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ListTagsForResource']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ListTagsForResource']['post']>[0]
          options: Parameters<(typeof client)['#Action=ListTagsForResource']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionListTagsForResourceMutationOptions<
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

export function getActionRebuildEnvironmentQueryKey(
  options: Parameters<(typeof client)['#Action=RebuildEnvironment']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=RebuildEnvironment', '/#Action=RebuildEnvironment', keyArgs] as const
}

export function getActionRebuildEnvironmentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RebuildEnvironment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RebuildEnvironment']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=RebuildEnvironment']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RebuildEnvironment']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionRebuildEnvironmentQueryKey>
  >({
    queryKey: getActionRebuildEnvironmentQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=RebuildEnvironment'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionRebuildEnvironment<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RebuildEnvironment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RebuildEnvironment']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RebuildEnvironment']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRebuildEnvironmentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RebuildEnvironment']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionRebuildEnvironmentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionRebuildEnvironment<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RebuildEnvironment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RebuildEnvironment']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RebuildEnvironment']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRebuildEnvironmentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RebuildEnvironment']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionRebuildEnvironmentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionRebuildEnvironmentMutationKey() {
  return ['#Action=RebuildEnvironment', '/#Action=RebuildEnvironment', 'POST'] as const
}

export function getPostActionRebuildEnvironmentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RebuildEnvironment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RebuildEnvironment']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RebuildEnvironment']['post']>[0]
      options: Parameters<(typeof client)['#Action=RebuildEnvironment']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRebuildEnvironmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RebuildEnvironment'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionRebuildEnvironment<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RebuildEnvironment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RebuildEnvironment']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=RebuildEnvironment']['post']>[0]
          options: Parameters<(typeof client)['#Action=RebuildEnvironment']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionRebuildEnvironmentMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionRequestEnvironmentInfoQueryKey(
  options: Parameters<(typeof client)['#Action=RequestEnvironmentInfo']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=RequestEnvironmentInfo', '/#Action=RequestEnvironmentInfo', keyArgs] as const
}

export function getActionRequestEnvironmentInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RequestEnvironmentInfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RequestEnvironmentInfo']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=RequestEnvironmentInfo']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RequestEnvironmentInfo']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionRequestEnvironmentInfoQueryKey>
  >({
    queryKey: getActionRequestEnvironmentInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=RequestEnvironmentInfo'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionRequestEnvironmentInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RequestEnvironmentInfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RequestEnvironmentInfo']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RequestEnvironmentInfo']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRequestEnvironmentInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RequestEnvironmentInfo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionRequestEnvironmentInfoQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionRequestEnvironmentInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RequestEnvironmentInfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RequestEnvironmentInfo']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RequestEnvironmentInfo']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRequestEnvironmentInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RequestEnvironmentInfo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionRequestEnvironmentInfoQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionRequestEnvironmentInfoMutationKey() {
  return ['#Action=RequestEnvironmentInfo', '/#Action=RequestEnvironmentInfo', 'POST'] as const
}

export function getPostActionRequestEnvironmentInfoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RequestEnvironmentInfo']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RequestEnvironmentInfo']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RequestEnvironmentInfo']['post']>[0]
      options: Parameters<(typeof client)['#Action=RequestEnvironmentInfo']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRequestEnvironmentInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RequestEnvironmentInfo'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionRequestEnvironmentInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RequestEnvironmentInfo']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RequestEnvironmentInfo']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=RequestEnvironmentInfo']['post']>[0]
          options: Parameters<(typeof client)['#Action=RequestEnvironmentInfo']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionRequestEnvironmentInfoMutationOptions<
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

export function getActionRestartAppServerQueryKey(
  options: Parameters<(typeof client)['#Action=RestartAppServer']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=RestartAppServer', '/#Action=RestartAppServer', keyArgs] as const
}

export function getActionRestartAppServerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RestartAppServer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RestartAppServer']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=RestartAppServer']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RestartAppServer']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionRestartAppServerQueryKey>
  >({
    queryKey: getActionRestartAppServerQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=RestartAppServer'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionRestartAppServer<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RestartAppServer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RestartAppServer']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RestartAppServer']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRestartAppServerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RestartAppServer']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionRestartAppServerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionRestartAppServer<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RestartAppServer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RestartAppServer']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RestartAppServer']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRestartAppServerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RestartAppServer']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionRestartAppServerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionRestartAppServerMutationKey() {
  return ['#Action=RestartAppServer', '/#Action=RestartAppServer', 'POST'] as const
}

export function getPostActionRestartAppServerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RestartAppServer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RestartAppServer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RestartAppServer']['post']>[0]
      options: Parameters<(typeof client)['#Action=RestartAppServer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRestartAppServerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RestartAppServer'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionRestartAppServer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RestartAppServer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RestartAppServer']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=RestartAppServer']['post']>[0]
          options: Parameters<(typeof client)['#Action=RestartAppServer']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionRestartAppServerMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionRetrieveEnvironmentInfoQueryKey(
  options: Parameters<(typeof client)['#Action=RetrieveEnvironmentInfo']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=RetrieveEnvironmentInfo', '/#Action=RetrieveEnvironmentInfo', keyArgs] as const
}

export function getActionRetrieveEnvironmentInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RetrieveEnvironmentInfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RetrieveEnvironmentInfo']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=RetrieveEnvironmentInfo']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RetrieveEnvironmentInfo']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionRetrieveEnvironmentInfoQueryKey>
  >({
    queryKey: getActionRetrieveEnvironmentInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=RetrieveEnvironmentInfo'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionRetrieveEnvironmentInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RetrieveEnvironmentInfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RetrieveEnvironmentInfo']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RetrieveEnvironmentInfo']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRetrieveEnvironmentInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RetrieveEnvironmentInfo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionRetrieveEnvironmentInfoQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionRetrieveEnvironmentInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RetrieveEnvironmentInfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RetrieveEnvironmentInfo']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RetrieveEnvironmentInfo']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRetrieveEnvironmentInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RetrieveEnvironmentInfo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionRetrieveEnvironmentInfoQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionRetrieveEnvironmentInfoMutationKey() {
  return ['#Action=RetrieveEnvironmentInfo', '/#Action=RetrieveEnvironmentInfo', 'POST'] as const
}

export function getPostActionRetrieveEnvironmentInfoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RetrieveEnvironmentInfo']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RetrieveEnvironmentInfo']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RetrieveEnvironmentInfo']['post']>[0]
      options: Parameters<(typeof client)['#Action=RetrieveEnvironmentInfo']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRetrieveEnvironmentInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RetrieveEnvironmentInfo'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionRetrieveEnvironmentInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RetrieveEnvironmentInfo']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RetrieveEnvironmentInfo']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=RetrieveEnvironmentInfo']['post']>[0]
          options: Parameters<(typeof client)['#Action=RetrieveEnvironmentInfo']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionRetrieveEnvironmentInfoMutationOptions<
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

export function getActionSwapEnvironmentCNAMEsQueryKey(
  options: Parameters<(typeof client)['#Action=SwapEnvironmentCNAMEs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=SwapEnvironmentCNAMEs', '/#Action=SwapEnvironmentCNAMEs', keyArgs] as const
}

export function getActionSwapEnvironmentCNAMEsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SwapEnvironmentCNAMEs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SwapEnvironmentCNAMEs']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=SwapEnvironmentCNAMEs']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SwapEnvironmentCNAMEs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionSwapEnvironmentCNAMEsQueryKey>
  >({
    queryKey: getActionSwapEnvironmentCNAMEsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=SwapEnvironmentCNAMEs'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionSwapEnvironmentCNAMEs<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SwapEnvironmentCNAMEs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SwapEnvironmentCNAMEs']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SwapEnvironmentCNAMEs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSwapEnvironmentCNAMEsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SwapEnvironmentCNAMEs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionSwapEnvironmentCNAMEsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionSwapEnvironmentCNAMEs<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SwapEnvironmentCNAMEs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SwapEnvironmentCNAMEs']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SwapEnvironmentCNAMEs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSwapEnvironmentCNAMEsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SwapEnvironmentCNAMEs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionSwapEnvironmentCNAMEsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionSwapEnvironmentCNAMEsMutationKey() {
  return ['#Action=SwapEnvironmentCNAMEs', '/#Action=SwapEnvironmentCNAMEs', 'POST'] as const
}

export function getPostActionSwapEnvironmentCNAMEsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SwapEnvironmentCNAMEs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SwapEnvironmentCNAMEs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SwapEnvironmentCNAMEs']['post']>[0]
      options: Parameters<(typeof client)['#Action=SwapEnvironmentCNAMEs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSwapEnvironmentCNAMEsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SwapEnvironmentCNAMEs'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionSwapEnvironmentCNAMEs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SwapEnvironmentCNAMEs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SwapEnvironmentCNAMEs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=SwapEnvironmentCNAMEs']['post']>[0]
          options: Parameters<(typeof client)['#Action=SwapEnvironmentCNAMEs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionSwapEnvironmentCNAMEsMutationOptions<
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

export function getActionTerminateEnvironmentQueryKey(
  options: Parameters<(typeof client)['#Action=TerminateEnvironment']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=TerminateEnvironment', '/#Action=TerminateEnvironment', keyArgs] as const
}

export function getActionTerminateEnvironmentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TerminateEnvironment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TerminateEnvironment']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=TerminateEnvironment']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=TerminateEnvironment']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionTerminateEnvironmentQueryKey>
  >({
    queryKey: getActionTerminateEnvironmentQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=TerminateEnvironment'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionTerminateEnvironment<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TerminateEnvironment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TerminateEnvironment']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=TerminateEnvironment']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionTerminateEnvironmentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=TerminateEnvironment']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionTerminateEnvironmentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionTerminateEnvironment<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=TerminateEnvironment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TerminateEnvironment']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=TerminateEnvironment']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionTerminateEnvironmentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=TerminateEnvironment']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionTerminateEnvironmentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionTerminateEnvironmentMutationKey() {
  return ['#Action=TerminateEnvironment', '/#Action=TerminateEnvironment', 'POST'] as const
}

export function getPostActionTerminateEnvironmentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TerminateEnvironment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=TerminateEnvironment']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=TerminateEnvironment']['post']>[0]
      options: Parameters<(typeof client)['#Action=TerminateEnvironment']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionTerminateEnvironmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=TerminateEnvironment'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionTerminateEnvironment<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=TerminateEnvironment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=TerminateEnvironment']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=TerminateEnvironment']['post']>[0]
          options: Parameters<(typeof client)['#Action=TerminateEnvironment']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionTerminateEnvironmentMutationOptions<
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

export function getActionUpdateApplicationQueryKey(
  options: Parameters<(typeof client)['#Action=UpdateApplication']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=UpdateApplication', '/#Action=UpdateApplication', keyArgs] as const
}

export function getActionUpdateApplicationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateApplication']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateApplication']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UpdateApplication']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateApplication']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUpdateApplicationQueryKey>
  >({
    queryKey: getActionUpdateApplicationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UpdateApplication'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionUpdateApplication<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateApplication']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateApplication']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateApplication']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateApplicationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateApplication']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionUpdateApplicationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionUpdateApplication<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateApplication']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateApplication']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateApplication']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateApplicationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateApplication']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionUpdateApplicationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionUpdateApplicationMutationKey() {
  return ['#Action=UpdateApplication', '/#Action=UpdateApplication', 'POST'] as const
}

export function getPostActionUpdateApplicationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateApplication']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateApplication']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UpdateApplication']['post']>[0]
      options: Parameters<(typeof client)['#Action=UpdateApplication']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUpdateApplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UpdateApplication'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUpdateApplication<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateApplication']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateApplication']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=UpdateApplication']['post']>[0]
          options: Parameters<(typeof client)['#Action=UpdateApplication']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUpdateApplicationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionUpdateApplicationResourceLifecycleQueryKey(
  options: Parameters<(typeof client)['#Action=UpdateApplicationResourceLifecycle']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=UpdateApplicationResourceLifecycle',
    '/#Action=UpdateApplicationResourceLifecycle',
    keyArgs,
  ] as const
}

export function getActionUpdateApplicationResourceLifecycleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateApplicationResourceLifecycle']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateApplicationResourceLifecycle']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UpdateApplicationResourceLifecycle']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateApplicationResourceLifecycle']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUpdateApplicationResourceLifecycleQueryKey>
  >({
    queryKey: getActionUpdateApplicationResourceLifecycleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UpdateApplicationResourceLifecycle'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionUpdateApplicationResourceLifecycle<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateApplicationResourceLifecycle']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateApplicationResourceLifecycle']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateApplicationResourceLifecycle']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateApplicationResourceLifecycleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateApplicationResourceLifecycle']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionUpdateApplicationResourceLifecycleQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionUpdateApplicationResourceLifecycle<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateApplicationResourceLifecycle']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateApplicationResourceLifecycle']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateApplicationResourceLifecycle']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateApplicationResourceLifecycleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateApplicationResourceLifecycle']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionUpdateApplicationResourceLifecycleQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionUpdateApplicationResourceLifecycleMutationKey() {
  return [
    '#Action=UpdateApplicationResourceLifecycle',
    '/#Action=UpdateApplicationResourceLifecycle',
    'POST',
  ] as const
}

export function getPostActionUpdateApplicationResourceLifecycleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateApplicationResourceLifecycle']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateApplicationResourceLifecycle']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UpdateApplicationResourceLifecycle']['post']>[0]
      options: Parameters<(typeof client)['#Action=UpdateApplicationResourceLifecycle']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUpdateApplicationResourceLifecycleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UpdateApplicationResourceLifecycle'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUpdateApplicationResourceLifecycle<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=UpdateApplicationResourceLifecycle']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=UpdateApplicationResourceLifecycle']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=UpdateApplicationResourceLifecycle']['post']>[0]
          options: Parameters<
            (typeof client)['#Action=UpdateApplicationResourceLifecycle']['post']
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
  const mutationDefaults = getPostActionUpdateApplicationResourceLifecycleMutationOptions<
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

export function getActionUpdateApplicationVersionQueryKey(
  options: Parameters<(typeof client)['#Action=UpdateApplicationVersion']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=UpdateApplicationVersion', '/#Action=UpdateApplicationVersion', keyArgs] as const
}

export function getActionUpdateApplicationVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateApplicationVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateApplicationVersion']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UpdateApplicationVersion']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateApplicationVersion']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUpdateApplicationVersionQueryKey>
  >({
    queryKey: getActionUpdateApplicationVersionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UpdateApplicationVersion'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionUpdateApplicationVersion<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateApplicationVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateApplicationVersion']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateApplicationVersion']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateApplicationVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateApplicationVersion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionUpdateApplicationVersionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionUpdateApplicationVersion<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateApplicationVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateApplicationVersion']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateApplicationVersion']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateApplicationVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateApplicationVersion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionUpdateApplicationVersionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionUpdateApplicationVersionMutationKey() {
  return ['#Action=UpdateApplicationVersion', '/#Action=UpdateApplicationVersion', 'POST'] as const
}

export function getPostActionUpdateApplicationVersionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateApplicationVersion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateApplicationVersion']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UpdateApplicationVersion']['post']>[0]
      options: Parameters<(typeof client)['#Action=UpdateApplicationVersion']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUpdateApplicationVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UpdateApplicationVersion'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUpdateApplicationVersion<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateApplicationVersion']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateApplicationVersion']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=UpdateApplicationVersion']['post']>[0]
          options: Parameters<(typeof client)['#Action=UpdateApplicationVersion']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUpdateApplicationVersionMutationOptions<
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

export function getActionUpdateConfigurationTemplateQueryKey(
  options: Parameters<(typeof client)['#Action=UpdateConfigurationTemplate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=UpdateConfigurationTemplate',
    '/#Action=UpdateConfigurationTemplate',
    keyArgs,
  ] as const
}

export function getActionUpdateConfigurationTemplateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateConfigurationTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateConfigurationTemplate']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UpdateConfigurationTemplate']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateConfigurationTemplate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUpdateConfigurationTemplateQueryKey>
  >({
    queryKey: getActionUpdateConfigurationTemplateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UpdateConfigurationTemplate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionUpdateConfigurationTemplate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateConfigurationTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateConfigurationTemplate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateConfigurationTemplate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateConfigurationTemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateConfigurationTemplate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionUpdateConfigurationTemplateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionUpdateConfigurationTemplate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateConfigurationTemplate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateConfigurationTemplate']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateConfigurationTemplate']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateConfigurationTemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateConfigurationTemplate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionUpdateConfigurationTemplateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionUpdateConfigurationTemplateMutationKey() {
  return [
    '#Action=UpdateConfigurationTemplate',
    '/#Action=UpdateConfigurationTemplate',
    'POST',
  ] as const
}

export function getPostActionUpdateConfigurationTemplateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateConfigurationTemplate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateConfigurationTemplate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UpdateConfigurationTemplate']['post']>[0]
      options: Parameters<(typeof client)['#Action=UpdateConfigurationTemplate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUpdateConfigurationTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UpdateConfigurationTemplate'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUpdateConfigurationTemplate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateConfigurationTemplate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateConfigurationTemplate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=UpdateConfigurationTemplate']['post']>[0]
          options: Parameters<(typeof client)['#Action=UpdateConfigurationTemplate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUpdateConfigurationTemplateMutationOptions<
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

export function getActionUpdateEnvironmentQueryKey(
  options: Parameters<(typeof client)['#Action=UpdateEnvironment']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=UpdateEnvironment', '/#Action=UpdateEnvironment', keyArgs] as const
}

export function getActionUpdateEnvironmentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateEnvironment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateEnvironment']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UpdateEnvironment']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateEnvironment']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUpdateEnvironmentQueryKey>
  >({
    queryKey: getActionUpdateEnvironmentQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UpdateEnvironment'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionUpdateEnvironment<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateEnvironment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateEnvironment']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateEnvironment']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateEnvironmentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateEnvironment']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionUpdateEnvironmentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionUpdateEnvironment<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateEnvironment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateEnvironment']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateEnvironment']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateEnvironmentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateEnvironment']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionUpdateEnvironmentQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionUpdateEnvironmentMutationKey() {
  return ['#Action=UpdateEnvironment', '/#Action=UpdateEnvironment', 'POST'] as const
}

export function getPostActionUpdateEnvironmentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateEnvironment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateEnvironment']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UpdateEnvironment']['post']>[0]
      options: Parameters<(typeof client)['#Action=UpdateEnvironment']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUpdateEnvironmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UpdateEnvironment'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUpdateEnvironment<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateEnvironment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateEnvironment']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=UpdateEnvironment']['post']>[0]
          options: Parameters<(typeof client)['#Action=UpdateEnvironment']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUpdateEnvironmentMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionUpdateTagsForResourceQueryKey(
  options: Parameters<(typeof client)['#Action=UpdateTagsForResource']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=UpdateTagsForResource', '/#Action=UpdateTagsForResource', keyArgs] as const
}

export function getActionUpdateTagsForResourceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateTagsForResource']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateTagsForResource']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=UpdateTagsForResource']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateTagsForResource']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionUpdateTagsForResourceQueryKey>
  >({
    queryKey: getActionUpdateTagsForResourceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=UpdateTagsForResource'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionUpdateTagsForResource<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateTagsForResource']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateTagsForResource']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateTagsForResource']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateTagsForResourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateTagsForResource']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionUpdateTagsForResourceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionUpdateTagsForResource<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=UpdateTagsForResource']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateTagsForResource']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateTagsForResource']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionUpdateTagsForResourceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=UpdateTagsForResource']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionUpdateTagsForResourceQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionUpdateTagsForResourceMutationKey() {
  return ['#Action=UpdateTagsForResource', '/#Action=UpdateTagsForResource', 'POST'] as const
}

export function getPostActionUpdateTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateTagsForResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=UpdateTagsForResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=UpdateTagsForResource']['post']>[0]
      options: Parameters<(typeof client)['#Action=UpdateTagsForResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionUpdateTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=UpdateTagsForResource'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionUpdateTagsForResource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=UpdateTagsForResource']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=UpdateTagsForResource']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=UpdateTagsForResource']['post']>[0]
          options: Parameters<(typeof client)['#Action=UpdateTagsForResource']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionUpdateTagsForResourceMutationOptions<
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

export function getActionValidateConfigurationSettingsQueryKey(
  options: Parameters<(typeof client)['#Action=ValidateConfigurationSettings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ValidateConfigurationSettings',
    '/#Action=ValidateConfigurationSettings',
    keyArgs,
  ] as const
}

export function getActionValidateConfigurationSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ValidateConfigurationSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ValidateConfigurationSettings']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ValidateConfigurationSettings']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ValidateConfigurationSettings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionValidateConfigurationSettingsQueryKey>
  >({
    queryKey: getActionValidateConfigurationSettingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ValidateConfigurationSettings'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionValidateConfigurationSettings<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ValidateConfigurationSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ValidateConfigurationSettings']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ValidateConfigurationSettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionValidateConfigurationSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ValidateConfigurationSettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionValidateConfigurationSettingsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionValidateConfigurationSettings<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ValidateConfigurationSettings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ValidateConfigurationSettings']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ValidateConfigurationSettings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionValidateConfigurationSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ValidateConfigurationSettings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionValidateConfigurationSettingsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionValidateConfigurationSettingsMutationKey() {
  return [
    '#Action=ValidateConfigurationSettings',
    '/#Action=ValidateConfigurationSettings',
    'POST',
  ] as const
}

export function getPostActionValidateConfigurationSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ValidateConfigurationSettings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ValidateConfigurationSettings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ValidateConfigurationSettings']['post']>[0]
      options: Parameters<(typeof client)['#Action=ValidateConfigurationSettings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionValidateConfigurationSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ValidateConfigurationSettings'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionValidateConfigurationSettings<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ValidateConfigurationSettings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ValidateConfigurationSettings']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ValidateConfigurationSettings']['post']>[0]
          options: Parameters<(typeof client)['#Action=ValidateConfigurationSettings']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionValidateConfigurationSettingsMutationOptions<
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
