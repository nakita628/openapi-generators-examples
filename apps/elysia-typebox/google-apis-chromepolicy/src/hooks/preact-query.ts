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

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1CustomerPoliciesFilesUploadPolicyFileMutationKey() {
  return ['v1', '/v1/{customer}/policies/files:uploadPolicyFile', 'POST'] as const
}

export function getPostV1CustomerPoliciesFilesUploadPolicyFileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['policies']['files:uploadPolicyFile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1>['policies']['files:uploadPolicyFile']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1>['policies']['files:uploadPolicyFile']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1>['policies']['files:uploadPolicyFile']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CustomerPoliciesFilesUploadPolicyFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1(params)
        .policies['files:uploadPolicyFile'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CustomerPoliciesFilesUploadPolicyFile<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['policies']['files:uploadPolicyFile']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1>['policies']['files:uploadPolicyFile']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1>['policies']['files:uploadPolicyFile']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1>['policies']['files:uploadPolicyFile']['post']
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
  const mutationDefaults = getPostV1CustomerPoliciesFilesUploadPolicyFileMutationOptions<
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

export function getPostV1CustomerPoliciesGroupsBatchDeleteMutationKey() {
  return ['v1', '/v1/{customer}/policies/groups:batchDelete', 'POST'] as const
}

export function getPostV1CustomerPoliciesGroupsBatchDeleteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['policies']['groups:batchDelete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['policies']['groups:batchDelete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['policies']['groups:batchDelete']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1>['policies']['groups:batchDelete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CustomerPoliciesGroupsBatchDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1(params)
        .policies['groups:batchDelete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CustomerPoliciesGroupsBatchDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['policies']['groups:batchDelete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1>['policies']['groups:batchDelete']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1>['policies']['groups:batchDelete']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1>['policies']['groups:batchDelete']['post']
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
  const mutationDefaults = getPostV1CustomerPoliciesGroupsBatchDeleteMutationOptions<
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

export function getPostV1CustomerPoliciesGroupsBatchModifyMutationKey() {
  return ['v1', '/v1/{customer}/policies/groups:batchModify', 'POST'] as const
}

export function getPostV1CustomerPoliciesGroupsBatchModifyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['policies']['groups:batchModify']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['policies']['groups:batchModify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['policies']['groups:batchModify']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1>['policies']['groups:batchModify']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CustomerPoliciesGroupsBatchModifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1(params)
        .policies['groups:batchModify'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CustomerPoliciesGroupsBatchModify<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['policies']['groups:batchModify']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1>['policies']['groups:batchModify']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1>['policies']['groups:batchModify']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1>['policies']['groups:batchModify']['post']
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
  const mutationDefaults = getPostV1CustomerPoliciesGroupsBatchModifyMutationOptions<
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

export function getPostV1CustomerPoliciesGroupsListGroupPriorityOrderingMutationKey() {
  return ['v1', '/v1/{customer}/policies/groups:listGroupPriorityOrdering', 'POST'] as const
}

export function getPostV1CustomerPoliciesGroupsListGroupPriorityOrderingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1>['policies']['groups:listGroupPriorityOrdering']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1>['policies']['groups:listGroupPriorityOrdering']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1>['policies']['groups:listGroupPriorityOrdering']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1>['policies']['groups:listGroupPriorityOrdering']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CustomerPoliciesGroupsListGroupPriorityOrderingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1(params)
        .policies['groups:listGroupPriorityOrdering'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CustomerPoliciesGroupsListGroupPriorityOrdering<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1>['policies']['groups:listGroupPriorityOrdering']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1>['policies']['groups:listGroupPriorityOrdering']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1>['policies']['groups:listGroupPriorityOrdering']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1>['policies']['groups:listGroupPriorityOrdering']['post']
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
  const mutationDefaults = getPostV1CustomerPoliciesGroupsListGroupPriorityOrderingMutationOptions<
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

export function getPostV1CustomerPoliciesGroupsUpdateGroupPriorityOrderingMutationKey() {
  return ['v1', '/v1/{customer}/policies/groups:updateGroupPriorityOrdering', 'POST'] as const
}

export function getPostV1CustomerPoliciesGroupsUpdateGroupPriorityOrderingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1>['policies']['groups:updateGroupPriorityOrdering']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1>['policies']['groups:updateGroupPriorityOrdering']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1>['policies']['groups:updateGroupPriorityOrdering']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1>['policies']['groups:updateGroupPriorityOrdering']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CustomerPoliciesGroupsUpdateGroupPriorityOrderingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1(params)
        .policies['groups:updateGroupPriorityOrdering'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CustomerPoliciesGroupsUpdateGroupPriorityOrdering<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1>['policies']['groups:updateGroupPriorityOrdering']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1>['policies']['groups:updateGroupPriorityOrdering']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1>['policies']['groups:updateGroupPriorityOrdering']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1>['policies']['groups:updateGroupPriorityOrdering']['post']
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
    getPostV1CustomerPoliciesGroupsUpdateGroupPriorityOrderingMutationOptions<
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

export function getPostV1CustomerPoliciesNetworksDefineCertificateMutationKey() {
  return ['v1', '/v1/{customer}/policies/networks:defineCertificate', 'POST'] as const
}

export function getPostV1CustomerPoliciesNetworksDefineCertificateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['policies']['networks:defineCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1>['policies']['networks:defineCertificate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1>['policies']['networks:defineCertificate']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1>['policies']['networks:defineCertificate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CustomerPoliciesNetworksDefineCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1(params)
        .policies['networks:defineCertificate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CustomerPoliciesNetworksDefineCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['policies']['networks:defineCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1>['policies']['networks:defineCertificate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1>['policies']['networks:defineCertificate']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1>['policies']['networks:defineCertificate']['post']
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
  const mutationDefaults = getPostV1CustomerPoliciesNetworksDefineCertificateMutationOptions<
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

export function getPostV1CustomerPoliciesNetworksDefineNetworkMutationKey() {
  return ['v1', '/v1/{customer}/policies/networks:defineNetwork', 'POST'] as const
}

export function getPostV1CustomerPoliciesNetworksDefineNetworkMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['policies']['networks:defineNetwork']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1>['policies']['networks:defineNetwork']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1>['policies']['networks:defineNetwork']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1>['policies']['networks:defineNetwork']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CustomerPoliciesNetworksDefineNetworkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1(params)
        .policies['networks:defineNetwork'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CustomerPoliciesNetworksDefineNetwork<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['policies']['networks:defineNetwork']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1>['policies']['networks:defineNetwork']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1>['policies']['networks:defineNetwork']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1>['policies']['networks:defineNetwork']['post']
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
  const mutationDefaults = getPostV1CustomerPoliciesNetworksDefineNetworkMutationOptions<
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

export function getPostV1CustomerPoliciesNetworksRemoveCertificateMutationKey() {
  return ['v1', '/v1/{customer}/policies/networks:removeCertificate', 'POST'] as const
}

export function getPostV1CustomerPoliciesNetworksRemoveCertificateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['policies']['networks:removeCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1>['policies']['networks:removeCertificate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1>['policies']['networks:removeCertificate']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1>['policies']['networks:removeCertificate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CustomerPoliciesNetworksRemoveCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1(params)
        .policies['networks:removeCertificate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CustomerPoliciesNetworksRemoveCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['policies']['networks:removeCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1>['policies']['networks:removeCertificate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1>['policies']['networks:removeCertificate']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1>['policies']['networks:removeCertificate']['post']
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
  const mutationDefaults = getPostV1CustomerPoliciesNetworksRemoveCertificateMutationOptions<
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

export function getPostV1CustomerPoliciesNetworksRemoveNetworkMutationKey() {
  return ['v1', '/v1/{customer}/policies/networks:removeNetwork', 'POST'] as const
}

export function getPostV1CustomerPoliciesNetworksRemoveNetworkMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['policies']['networks:removeNetwork']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1>['policies']['networks:removeNetwork']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1>['policies']['networks:removeNetwork']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1>['policies']['networks:removeNetwork']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CustomerPoliciesNetworksRemoveNetworkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1(params)
        .policies['networks:removeNetwork'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CustomerPoliciesNetworksRemoveNetwork<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['policies']['networks:removeNetwork']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1>['policies']['networks:removeNetwork']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1>['policies']['networks:removeNetwork']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1>['policies']['networks:removeNetwork']['post']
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
  const mutationDefaults = getPostV1CustomerPoliciesNetworksRemoveNetworkMutationOptions<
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

export function getPostV1CustomerPoliciesOrgunitsBatchInheritMutationKey() {
  return ['v1', '/v1/{customer}/policies/orgunits:batchInherit', 'POST'] as const
}

export function getPostV1CustomerPoliciesOrgunitsBatchInheritMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['policies']['orgunits:batchInherit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1>['policies']['orgunits:batchInherit']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['policies']['orgunits:batchInherit']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1>['policies']['orgunits:batchInherit']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CustomerPoliciesOrgunitsBatchInheritMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1(params)
        .policies['orgunits:batchInherit'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CustomerPoliciesOrgunitsBatchInherit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['policies']['orgunits:batchInherit']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1>['policies']['orgunits:batchInherit']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1>['policies']['orgunits:batchInherit']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1>['policies']['orgunits:batchInherit']['post']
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
  const mutationDefaults = getPostV1CustomerPoliciesOrgunitsBatchInheritMutationOptions<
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

export function getPostV1CustomerPoliciesOrgunitsBatchModifyMutationKey() {
  return ['v1', '/v1/{customer}/policies/orgunits:batchModify', 'POST'] as const
}

export function getPostV1CustomerPoliciesOrgunitsBatchModifyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['policies']['orgunits:batchModify']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['policies']['orgunits:batchModify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['policies']['orgunits:batchModify']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1>['policies']['orgunits:batchModify']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CustomerPoliciesOrgunitsBatchModifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .v1(params)
        .policies['orgunits:batchModify'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CustomerPoliciesOrgunitsBatchModify<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['policies']['orgunits:batchModify']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1>['policies']['orgunits:batchModify']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1>['policies']['orgunits:batchModify']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1>['policies']['orgunits:batchModify']['post']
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
  const mutationDefaults = getPostV1CustomerPoliciesOrgunitsBatchModifyMutationOptions<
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

export function getPostV1CustomerPoliciesResolveMutationKey() {
  return ['v1', '/v1/{customer}/policies:resolve', 'POST'] as const
}

export function getPostV1CustomerPoliciesResolveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['policies:resolve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['policies:resolve']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['policies:resolve']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['policies:resolve']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CustomerPoliciesResolveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(params)['policies:resolve'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1CustomerPoliciesResolve<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['policies:resolve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1>['policies:resolve']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1>['policies:resolve']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1>['policies:resolve']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1CustomerPoliciesResolveMutationOptions<TError, TOnMutateResult>(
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

export function getV1NameQueryKey(params: Parameters<typeof client.v1>[0]) {
  return ['v1', '/v1/{name}', params] as const
}

export function getV1NameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1NameQueryKey>
  >({
    queryKey: getV1NameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1ParentPolicySchemasQueryKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['policySchemas']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/policySchemas', params, keyArgs] as const
}

export function getV1ParentPolicySchemasQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['policySchemas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['policySchemas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['policySchemas']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['policySchemas']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ParentPolicySchemasQueryKey>
  >({
    queryKey: getV1ParentPolicySchemasQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .policySchemas.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ParentPolicySchemas<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['policySchemas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['policySchemas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1>['policySchemas']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ParentPolicySchemasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['policySchemas']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ParentPolicySchemasQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ParentPolicySchemas<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['policySchemas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['policySchemas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1>['policySchemas']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ParentPolicySchemasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['policySchemas']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ParentPolicySchemasQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
