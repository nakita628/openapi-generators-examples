import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1CustomerPoliciesFilesUploadPolicyFileKey() {
  return ['v1', '/v1/{customer}/policies/files:uploadPolicyFile', 'POST'] as const
}

export function usePostV1CustomerPoliciesFilesUploadPolicyFile<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['policies']['files:uploadPolicyFile']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1>['policies']['files:uploadPolicyFile']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1>['policies']['files:uploadPolicyFile']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1>['policies']['files:uploadPolicyFile']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CustomerPoliciesFilesUploadPolicyFileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1>['policies']['files:uploadPolicyFile']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1>['policies']['files:uploadPolicyFile']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1>['policies']['files:uploadPolicyFile']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1>['policies']['files:uploadPolicyFile']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1>['policies']['files:uploadPolicyFile']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v1(params)
          .policies['files:uploadPolicyFile'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CustomerPoliciesGroupsBatchDeleteKey() {
  return ['v1', '/v1/{customer}/policies/groups:batchDelete', 'POST'] as const
}

export function usePostV1CustomerPoliciesGroupsBatchDelete<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['policies']['groups:batchDelete']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1>['policies']['groups:batchDelete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1>['policies']['groups:batchDelete']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1>['policies']['groups:batchDelete']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CustomerPoliciesGroupsBatchDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1>['policies']['groups:batchDelete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1>['policies']['groups:batchDelete']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1>['policies']['groups:batchDelete']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1>['policies']['groups:batchDelete']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1>['policies']['groups:batchDelete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v1(params)
          .policies['groups:batchDelete'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CustomerPoliciesGroupsBatchModifyKey() {
  return ['v1', '/v1/{customer}/policies/groups:batchModify', 'POST'] as const
}

export function usePostV1CustomerPoliciesGroupsBatchModify<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['policies']['groups:batchModify']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1>['policies']['groups:batchModify']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1>['policies']['groups:batchModify']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1>['policies']['groups:batchModify']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CustomerPoliciesGroupsBatchModifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1>['policies']['groups:batchModify']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1>['policies']['groups:batchModify']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1>['policies']['groups:batchModify']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1>['policies']['groups:batchModify']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1>['policies']['groups:batchModify']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v1(params)
          .policies['groups:batchModify'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CustomerPoliciesGroupsListGroupPriorityOrderingKey() {
  return ['v1', '/v1/{customer}/policies/groups:listGroupPriorityOrdering', 'POST'] as const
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
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1>['policies']['groups:listGroupPriorityOrdering']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1>['policies']['groups:listGroupPriorityOrdering']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1>['policies']['groups:listGroupPriorityOrdering']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CustomerPoliciesGroupsListGroupPriorityOrderingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1>['policies']['groups:listGroupPriorityOrdering']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1>['policies']['groups:listGroupPriorityOrdering']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1>['policies']['groups:listGroupPriorityOrdering']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1>['policies']['groups:listGroupPriorityOrdering']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1>['policies']['groups:listGroupPriorityOrdering']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v1(params)
          .policies['groups:listGroupPriorityOrdering'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CustomerPoliciesGroupsUpdateGroupPriorityOrderingKey() {
  return ['v1', '/v1/{customer}/policies/groups:updateGroupPriorityOrdering', 'POST'] as const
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
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1>['policies']['groups:updateGroupPriorityOrdering']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1>['policies']['groups:updateGroupPriorityOrdering']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1>['policies']['groups:updateGroupPriorityOrdering']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CustomerPoliciesGroupsUpdateGroupPriorityOrderingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1>['policies']['groups:updateGroupPriorityOrdering']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1>['policies']['groups:updateGroupPriorityOrdering']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1>['policies']['groups:updateGroupPriorityOrdering']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1>['policies']['groups:updateGroupPriorityOrdering']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1>['policies']['groups:updateGroupPriorityOrdering']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v1(params)
          .policies['groups:updateGroupPriorityOrdering'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CustomerPoliciesNetworksDefineCertificateKey() {
  return ['v1', '/v1/{customer}/policies/networks:defineCertificate', 'POST'] as const
}

export function usePostV1CustomerPoliciesNetworksDefineCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['policies']['networks:defineCertificate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1>['policies']['networks:defineCertificate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1>['policies']['networks:defineCertificate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1>['policies']['networks:defineCertificate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CustomerPoliciesNetworksDefineCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1>['policies']['networks:defineCertificate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1>['policies']['networks:defineCertificate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1>['policies']['networks:defineCertificate']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1>['policies']['networks:defineCertificate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1>['policies']['networks:defineCertificate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v1(params)
          .policies['networks:defineCertificate'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CustomerPoliciesNetworksDefineNetworkKey() {
  return ['v1', '/v1/{customer}/policies/networks:defineNetwork', 'POST'] as const
}

export function usePostV1CustomerPoliciesNetworksDefineNetwork<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['policies']['networks:defineNetwork']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1>['policies']['networks:defineNetwork']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1>['policies']['networks:defineNetwork']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1>['policies']['networks:defineNetwork']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CustomerPoliciesNetworksDefineNetworkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1>['policies']['networks:defineNetwork']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1>['policies']['networks:defineNetwork']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1>['policies']['networks:defineNetwork']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1>['policies']['networks:defineNetwork']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1>['policies']['networks:defineNetwork']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v1(params)
          .policies['networks:defineNetwork'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CustomerPoliciesNetworksRemoveCertificateKey() {
  return ['v1', '/v1/{customer}/policies/networks:removeCertificate', 'POST'] as const
}

export function usePostV1CustomerPoliciesNetworksRemoveCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['policies']['networks:removeCertificate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1>['policies']['networks:removeCertificate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1>['policies']['networks:removeCertificate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1>['policies']['networks:removeCertificate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CustomerPoliciesNetworksRemoveCertificateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1>['policies']['networks:removeCertificate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1>['policies']['networks:removeCertificate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1>['policies']['networks:removeCertificate']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1>['policies']['networks:removeCertificate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1>['policies']['networks:removeCertificate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v1(params)
          .policies['networks:removeCertificate'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CustomerPoliciesNetworksRemoveNetworkKey() {
  return ['v1', '/v1/{customer}/policies/networks:removeNetwork', 'POST'] as const
}

export function usePostV1CustomerPoliciesNetworksRemoveNetwork<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['policies']['networks:removeNetwork']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1>['policies']['networks:removeNetwork']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1>['policies']['networks:removeNetwork']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1>['policies']['networks:removeNetwork']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CustomerPoliciesNetworksRemoveNetworkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1>['policies']['networks:removeNetwork']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1>['policies']['networks:removeNetwork']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1>['policies']['networks:removeNetwork']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1>['policies']['networks:removeNetwork']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1>['policies']['networks:removeNetwork']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v1(params)
          .policies['networks:removeNetwork'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CustomerPoliciesOrgunitsBatchInheritKey() {
  return ['v1', '/v1/{customer}/policies/orgunits:batchInherit', 'POST'] as const
}

export function usePostV1CustomerPoliciesOrgunitsBatchInherit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['policies']['orgunits:batchInherit']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1>['policies']['orgunits:batchInherit']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1>['policies']['orgunits:batchInherit']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1>['policies']['orgunits:batchInherit']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CustomerPoliciesOrgunitsBatchInheritKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1>['policies']['orgunits:batchInherit']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1>['policies']['orgunits:batchInherit']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1>['policies']['orgunits:batchInherit']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1>['policies']['orgunits:batchInherit']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1>['policies']['orgunits:batchInherit']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v1(params)
          .policies['orgunits:batchInherit'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CustomerPoliciesOrgunitsBatchModifyKey() {
  return ['v1', '/v1/{customer}/policies/orgunits:batchModify', 'POST'] as const
}

export function usePostV1CustomerPoliciesOrgunitsBatchModify<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1>['policies']['orgunits:batchModify']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1>['policies']['orgunits:batchModify']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1>['policies']['orgunits:batchModify']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1>['policies']['orgunits:batchModify']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CustomerPoliciesOrgunitsBatchModifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1>['policies']['orgunits:batchModify']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1>['policies']['orgunits:batchModify']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1>['policies']['orgunits:batchModify']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.v1>['policies']['orgunits:batchModify']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1>['policies']['orgunits:batchModify']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v1(params)
          .policies['orgunits:batchModify'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CustomerPoliciesResolveKey() {
  return ['v1', '/v1/{customer}/policies:resolve', 'POST'] as const
}

export function usePostV1CustomerPoliciesResolve<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['policies:resolve']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1>['policies:resolve']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1>['policies:resolve']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1>['policies:resolve']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CustomerPoliciesResolveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1>['policies:resolve']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1>['policies:resolve']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1>['policies:resolve']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1>['policies:resolve']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1>['policies:resolve']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v1(params)
          ['policies:resolve'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1NameKey(params: Parameters<typeof client.v1>[0]) {
  return ['v1', '/v1/{name}', params] as const
}

export function useGetV1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1NameKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1NameKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ParentPolicySchemasKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['policySchemas']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/policySchemas', params, keyArgs] as const
}

export function useGetV1ParentPolicySchemas<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['policySchemas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1>['policySchemas']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1>['policySchemas']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ParentPolicySchemasKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1>['policySchemas']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1(params).policySchemas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ParentPolicySchemas<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['policySchemas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1>['policySchemas']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1>['policySchemas']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ParentPolicySchemasKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1>['policySchemas']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1(params).policySchemas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
