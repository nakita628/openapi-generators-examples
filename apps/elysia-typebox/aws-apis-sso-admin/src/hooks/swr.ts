import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetSWBExternalServiceAttachCustomerManagedPolicyReferenceToPermissionSetKey() {
  return [
    '#X-Amz-Target=SWBExternalService.AttachCustomerManagedPolicyReferenceToPermissionSet',
  ] as const
}

export function getXAmzTargetSWBExternalServiceAttachManagedPolicyToPermissionSetKey() {
  return ['#X-Amz-Target=SWBExternalService.AttachManagedPolicyToPermissionSet'] as const
}

export function getXAmzTargetSWBExternalServiceCreateAccountAssignmentKey() {
  return ['#X-Amz-Target=SWBExternalService.CreateAccountAssignment'] as const
}

export function getXAmzTargetSWBExternalServiceCreateInstanceAccessControlAttributeConfigurationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.CreateInstanceAccessControlAttributeConfiguration',
  ] as const
}

export function getXAmzTargetSWBExternalServiceCreatePermissionSetKey() {
  return ['#X-Amz-Target=SWBExternalService.CreatePermissionSet'] as const
}

export function getXAmzTargetSWBExternalServiceDeleteAccountAssignmentKey() {
  return ['#X-Amz-Target=SWBExternalService.DeleteAccountAssignment'] as const
}

export function getXAmzTargetSWBExternalServiceDeleteInlinePolicyFromPermissionSetKey() {
  return ['#X-Amz-Target=SWBExternalService.DeleteInlinePolicyFromPermissionSet'] as const
}

export function getXAmzTargetSWBExternalServiceDeleteInstanceAccessControlAttributeConfigurationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.DeleteInstanceAccessControlAttributeConfiguration',
  ] as const
}

export function getXAmzTargetSWBExternalServiceDeletePermissionSetKey() {
  return ['#X-Amz-Target=SWBExternalService.DeletePermissionSet'] as const
}

export function getXAmzTargetSWBExternalServiceDeletePermissionsBoundaryFromPermissionSetKey() {
  return ['#X-Amz-Target=SWBExternalService.DeletePermissionsBoundaryFromPermissionSet'] as const
}

export function getXAmzTargetSWBExternalServiceDescribeAccountAssignmentCreationStatusKey() {
  return ['#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentCreationStatus'] as const
}

export function getXAmzTargetSWBExternalServiceDescribeAccountAssignmentDeletionStatusKey() {
  return ['#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentDeletionStatus'] as const
}

export function getXAmzTargetSWBExternalServiceDescribeInstanceAccessControlAttributeConfigurationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.DescribeInstanceAccessControlAttributeConfiguration',
  ] as const
}

export function getXAmzTargetSWBExternalServiceDescribePermissionSetKey() {
  return ['#X-Amz-Target=SWBExternalService.DescribePermissionSet'] as const
}

export function getXAmzTargetSWBExternalServiceDescribePermissionSetProvisioningStatusKey() {
  return ['#X-Amz-Target=SWBExternalService.DescribePermissionSetProvisioningStatus'] as const
}

export function getXAmzTargetSWBExternalServiceDetachCustomerManagedPolicyReferenceFromPermissionSetKey() {
  return [
    '#X-Amz-Target=SWBExternalService.DetachCustomerManagedPolicyReferenceFromPermissionSet',
  ] as const
}

export function getXAmzTargetSWBExternalServiceDetachManagedPolicyFromPermissionSetKey() {
  return ['#X-Amz-Target=SWBExternalService.DetachManagedPolicyFromPermissionSet'] as const
}

export function getXAmzTargetSWBExternalServiceGetInlinePolicyForPermissionSetKey() {
  return ['#X-Amz-Target=SWBExternalService.GetInlinePolicyForPermissionSet'] as const
}

export function getXAmzTargetSWBExternalServiceGetPermissionsBoundaryForPermissionSetKey() {
  return ['#X-Amz-Target=SWBExternalService.GetPermissionsBoundaryForPermissionSet'] as const
}

export function getXAmzTargetSWBExternalServiceListAccountAssignmentCreationStatusKey() {
  return ['#X-Amz-Target=SWBExternalService.ListAccountAssignmentCreationStatus'] as const
}

export function getXAmzTargetSWBExternalServiceListAccountAssignmentDeletionStatusKey() {
  return ['#X-Amz-Target=SWBExternalService.ListAccountAssignmentDeletionStatus'] as const
}

export function getXAmzTargetSWBExternalServiceListAccountAssignmentsKey() {
  return ['#X-Amz-Target=SWBExternalService.ListAccountAssignments'] as const
}

export function getXAmzTargetSWBExternalServiceListAccountsForProvisionedPermissionSetKey() {
  return ['#X-Amz-Target=SWBExternalService.ListAccountsForProvisionedPermissionSet'] as const
}

export function getXAmzTargetSWBExternalServiceListCustomerManagedPolicyReferencesInPermissionSetKey() {
  return [
    '#X-Amz-Target=SWBExternalService.ListCustomerManagedPolicyReferencesInPermissionSet',
  ] as const
}

export function getXAmzTargetSWBExternalServiceListInstancesKey() {
  return ['#X-Amz-Target=SWBExternalService.ListInstances'] as const
}

export function getXAmzTargetSWBExternalServiceListManagedPoliciesInPermissionSetKey() {
  return ['#X-Amz-Target=SWBExternalService.ListManagedPoliciesInPermissionSet'] as const
}

export function getXAmzTargetSWBExternalServiceListPermissionSetProvisioningStatusKey() {
  return ['#X-Amz-Target=SWBExternalService.ListPermissionSetProvisioningStatus'] as const
}

export function getXAmzTargetSWBExternalServiceListPermissionSetsKey() {
  return ['#X-Amz-Target=SWBExternalService.ListPermissionSets'] as const
}

export function getXAmzTargetSWBExternalServiceListPermissionSetsProvisionedToAccountKey() {
  return ['#X-Amz-Target=SWBExternalService.ListPermissionSetsProvisionedToAccount'] as const
}

export function getXAmzTargetSWBExternalServiceListTagsForResourceKey() {
  return ['#X-Amz-Target=SWBExternalService.ListTagsForResource'] as const
}

export function getXAmzTargetSWBExternalServiceProvisionPermissionSetKey() {
  return ['#X-Amz-Target=SWBExternalService.ProvisionPermissionSet'] as const
}

export function getXAmzTargetSWBExternalServicePutInlinePolicyToPermissionSetKey() {
  return ['#X-Amz-Target=SWBExternalService.PutInlinePolicyToPermissionSet'] as const
}

export function getXAmzTargetSWBExternalServicePutPermissionsBoundaryToPermissionSetKey() {
  return ['#X-Amz-Target=SWBExternalService.PutPermissionsBoundaryToPermissionSet'] as const
}

export function getXAmzTargetSWBExternalServiceTagResourceKey() {
  return ['#X-Amz-Target=SWBExternalService.TagResource'] as const
}

export function getXAmzTargetSWBExternalServiceUntagResourceKey() {
  return ['#X-Amz-Target=SWBExternalService.UntagResource'] as const
}

export function getXAmzTargetSWBExternalServiceUpdateInstanceAccessControlAttributeConfigurationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.UpdateInstanceAccessControlAttributeConfiguration',
  ] as const
}

export function getXAmzTargetSWBExternalServiceUpdatePermissionSetKey() {
  return ['#X-Amz-Target=SWBExternalService.UpdatePermissionSet'] as const
}

export function getPostXAmzTargetSWBExternalServiceAttachCustomerManagedPolicyReferenceToPermissionSetKey() {
  return [
    '#X-Amz-Target=SWBExternalService.AttachCustomerManagedPolicyReferenceToPermissionSet',
    '/#X-Amz-Target=SWBExternalService.AttachCustomerManagedPolicyReferenceToPermissionSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetSWBExternalServiceAttachCustomerManagedPolicyReferenceToPermissionSet<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.AttachCustomerManagedPolicyReferenceToPermissionSet']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.AttachCustomerManagedPolicyReferenceToPermissionSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.AttachCustomerManagedPolicyReferenceToPermissionSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.AttachCustomerManagedPolicyReferenceToPermissionSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetSWBExternalServiceAttachCustomerManagedPolicyReferenceToPermissionSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SWBExternalService.AttachCustomerManagedPolicyReferenceToPermissionSet']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.AttachCustomerManagedPolicyReferenceToPermissionSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.AttachCustomerManagedPolicyReferenceToPermissionSet']['post']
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
              (typeof client)['#X-Amz-Target=SWBExternalService.AttachCustomerManagedPolicyReferenceToPermissionSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.AttachCustomerManagedPolicyReferenceToPermissionSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SWBExternalService.AttachCustomerManagedPolicyReferenceToPermissionSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSWBExternalServiceAttachManagedPolicyToPermissionSetKey() {
  return [
    '#X-Amz-Target=SWBExternalService.AttachManagedPolicyToPermissionSet',
    '/#X-Amz-Target=SWBExternalService.AttachManagedPolicyToPermissionSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetSWBExternalServiceAttachManagedPolicyToPermissionSet<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.AttachManagedPolicyToPermissionSet']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.AttachManagedPolicyToPermissionSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.AttachManagedPolicyToPermissionSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.AttachManagedPolicyToPermissionSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetSWBExternalServiceAttachManagedPolicyToPermissionSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SWBExternalService.AttachManagedPolicyToPermissionSet']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.AttachManagedPolicyToPermissionSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.AttachManagedPolicyToPermissionSet']['post']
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
              (typeof client)['#X-Amz-Target=SWBExternalService.AttachManagedPolicyToPermissionSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.AttachManagedPolicyToPermissionSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SWBExternalService.AttachManagedPolicyToPermissionSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSWBExternalServiceCreateAccountAssignmentKey() {
  return [
    '#X-Amz-Target=SWBExternalService.CreateAccountAssignment',
    '/#X-Amz-Target=SWBExternalService.CreateAccountAssignment',
    'POST',
  ] as const
}

export function usePostXAmzTargetSWBExternalServiceCreateAccountAssignment<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.CreateAccountAssignment']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.CreateAccountAssignment']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.CreateAccountAssignment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.CreateAccountAssignment']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSWBExternalServiceCreateAccountAssignmentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SWBExternalService.CreateAccountAssignment']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.CreateAccountAssignment']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.CreateAccountAssignment']['post']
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
              (typeof client)['#X-Amz-Target=SWBExternalService.CreateAccountAssignment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.CreateAccountAssignment']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SWBExternalService.CreateAccountAssignment'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSWBExternalServiceCreateInstanceAccessControlAttributeConfigurationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.CreateInstanceAccessControlAttributeConfiguration',
    '/#X-Amz-Target=SWBExternalService.CreateInstanceAccessControlAttributeConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetSWBExternalServiceCreateInstanceAccessControlAttributeConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.CreateInstanceAccessControlAttributeConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.CreateInstanceAccessControlAttributeConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.CreateInstanceAccessControlAttributeConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.CreateInstanceAccessControlAttributeConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetSWBExternalServiceCreateInstanceAccessControlAttributeConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SWBExternalService.CreateInstanceAccessControlAttributeConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.CreateInstanceAccessControlAttributeConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.CreateInstanceAccessControlAttributeConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=SWBExternalService.CreateInstanceAccessControlAttributeConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.CreateInstanceAccessControlAttributeConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SWBExternalService.CreateInstanceAccessControlAttributeConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSWBExternalServiceCreatePermissionSetKey() {
  return [
    '#X-Amz-Target=SWBExternalService.CreatePermissionSet',
    '/#X-Amz-Target=SWBExternalService.CreatePermissionSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetSWBExternalServiceCreatePermissionSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.CreatePermissionSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.CreatePermissionSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.CreatePermissionSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.CreatePermissionSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSWBExternalServiceCreatePermissionSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SWBExternalService.CreatePermissionSet']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.CreatePermissionSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.CreatePermissionSet']['post']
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
              (typeof client)['#X-Amz-Target=SWBExternalService.CreatePermissionSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.CreatePermissionSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SWBExternalService.CreatePermissionSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSWBExternalServiceDeleteAccountAssignmentKey() {
  return [
    '#X-Amz-Target=SWBExternalService.DeleteAccountAssignment',
    '/#X-Amz-Target=SWBExternalService.DeleteAccountAssignment',
    'POST',
  ] as const
}

export function usePostXAmzTargetSWBExternalServiceDeleteAccountAssignment<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.DeleteAccountAssignment']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.DeleteAccountAssignment']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DeleteAccountAssignment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DeleteAccountAssignment']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSWBExternalServiceDeleteAccountAssignmentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SWBExternalService.DeleteAccountAssignment']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.DeleteAccountAssignment']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.DeleteAccountAssignment']['post']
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
              (typeof client)['#X-Amz-Target=SWBExternalService.DeleteAccountAssignment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.DeleteAccountAssignment']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SWBExternalService.DeleteAccountAssignment'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSWBExternalServiceDeleteInlinePolicyFromPermissionSetKey() {
  return [
    '#X-Amz-Target=SWBExternalService.DeleteInlinePolicyFromPermissionSet',
    '/#X-Amz-Target=SWBExternalService.DeleteInlinePolicyFromPermissionSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetSWBExternalServiceDeleteInlinePolicyFromPermissionSet<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.DeleteInlinePolicyFromPermissionSet']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.DeleteInlinePolicyFromPermissionSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DeleteInlinePolicyFromPermissionSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DeleteInlinePolicyFromPermissionSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetSWBExternalServiceDeleteInlinePolicyFromPermissionSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SWBExternalService.DeleteInlinePolicyFromPermissionSet']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.DeleteInlinePolicyFromPermissionSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.DeleteInlinePolicyFromPermissionSet']['post']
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
              (typeof client)['#X-Amz-Target=SWBExternalService.DeleteInlinePolicyFromPermissionSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.DeleteInlinePolicyFromPermissionSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SWBExternalService.DeleteInlinePolicyFromPermissionSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSWBExternalServiceDeleteInstanceAccessControlAttributeConfigurationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.DeleteInstanceAccessControlAttributeConfiguration',
    '/#X-Amz-Target=SWBExternalService.DeleteInstanceAccessControlAttributeConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetSWBExternalServiceDeleteInstanceAccessControlAttributeConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.DeleteInstanceAccessControlAttributeConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.DeleteInstanceAccessControlAttributeConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DeleteInstanceAccessControlAttributeConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DeleteInstanceAccessControlAttributeConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetSWBExternalServiceDeleteInstanceAccessControlAttributeConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SWBExternalService.DeleteInstanceAccessControlAttributeConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.DeleteInstanceAccessControlAttributeConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.DeleteInstanceAccessControlAttributeConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=SWBExternalService.DeleteInstanceAccessControlAttributeConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.DeleteInstanceAccessControlAttributeConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SWBExternalService.DeleteInstanceAccessControlAttributeConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSWBExternalServiceDeletePermissionSetKey() {
  return [
    '#X-Amz-Target=SWBExternalService.DeletePermissionSet',
    '/#X-Amz-Target=SWBExternalService.DeletePermissionSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetSWBExternalServiceDeletePermissionSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.DeletePermissionSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.DeletePermissionSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DeletePermissionSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DeletePermissionSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSWBExternalServiceDeletePermissionSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SWBExternalService.DeletePermissionSet']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.DeletePermissionSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.DeletePermissionSet']['post']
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
              (typeof client)['#X-Amz-Target=SWBExternalService.DeletePermissionSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.DeletePermissionSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SWBExternalService.DeletePermissionSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSWBExternalServiceDeletePermissionsBoundaryFromPermissionSetKey() {
  return [
    '#X-Amz-Target=SWBExternalService.DeletePermissionsBoundaryFromPermissionSet',
    '/#X-Amz-Target=SWBExternalService.DeletePermissionsBoundaryFromPermissionSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetSWBExternalServiceDeletePermissionsBoundaryFromPermissionSet<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.DeletePermissionsBoundaryFromPermissionSet']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.DeletePermissionsBoundaryFromPermissionSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DeletePermissionsBoundaryFromPermissionSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DeletePermissionsBoundaryFromPermissionSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetSWBExternalServiceDeletePermissionsBoundaryFromPermissionSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SWBExternalService.DeletePermissionsBoundaryFromPermissionSet']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.DeletePermissionsBoundaryFromPermissionSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.DeletePermissionsBoundaryFromPermissionSet']['post']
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
              (typeof client)['#X-Amz-Target=SWBExternalService.DeletePermissionsBoundaryFromPermissionSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.DeletePermissionsBoundaryFromPermissionSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SWBExternalService.DeletePermissionsBoundaryFromPermissionSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSWBExternalServiceDescribeAccountAssignmentCreationStatusKey() {
  return [
    '#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentCreationStatus',
    '/#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentCreationStatus',
    'POST',
  ] as const
}

export function usePostXAmzTargetSWBExternalServiceDescribeAccountAssignmentCreationStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentCreationStatus']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentCreationStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentCreationStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentCreationStatus']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetSWBExternalServiceDescribeAccountAssignmentCreationStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentCreationStatus']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentCreationStatus']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentCreationStatus']['post']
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
              (typeof client)['#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentCreationStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentCreationStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentCreationStatus'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSWBExternalServiceDescribeAccountAssignmentDeletionStatusKey() {
  return [
    '#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentDeletionStatus',
    '/#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentDeletionStatus',
    'POST',
  ] as const
}

export function usePostXAmzTargetSWBExternalServiceDescribeAccountAssignmentDeletionStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentDeletionStatus']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentDeletionStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentDeletionStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentDeletionStatus']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetSWBExternalServiceDescribeAccountAssignmentDeletionStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentDeletionStatus']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentDeletionStatus']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentDeletionStatus']['post']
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
              (typeof client)['#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentDeletionStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentDeletionStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentDeletionStatus'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSWBExternalServiceDescribeInstanceAccessControlAttributeConfigurationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.DescribeInstanceAccessControlAttributeConfiguration',
    '/#X-Amz-Target=SWBExternalService.DescribeInstanceAccessControlAttributeConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetSWBExternalServiceDescribeInstanceAccessControlAttributeConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.DescribeInstanceAccessControlAttributeConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.DescribeInstanceAccessControlAttributeConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DescribeInstanceAccessControlAttributeConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DescribeInstanceAccessControlAttributeConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetSWBExternalServiceDescribeInstanceAccessControlAttributeConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SWBExternalService.DescribeInstanceAccessControlAttributeConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.DescribeInstanceAccessControlAttributeConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.DescribeInstanceAccessControlAttributeConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=SWBExternalService.DescribeInstanceAccessControlAttributeConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.DescribeInstanceAccessControlAttributeConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SWBExternalService.DescribeInstanceAccessControlAttributeConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSWBExternalServiceDescribePermissionSetKey() {
  return [
    '#X-Amz-Target=SWBExternalService.DescribePermissionSet',
    '/#X-Amz-Target=SWBExternalService.DescribePermissionSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetSWBExternalServiceDescribePermissionSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.DescribePermissionSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.DescribePermissionSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DescribePermissionSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DescribePermissionSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSWBExternalServiceDescribePermissionSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SWBExternalService.DescribePermissionSet']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.DescribePermissionSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.DescribePermissionSet']['post']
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
              (typeof client)['#X-Amz-Target=SWBExternalService.DescribePermissionSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.DescribePermissionSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SWBExternalService.DescribePermissionSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSWBExternalServiceDescribePermissionSetProvisioningStatusKey() {
  return [
    '#X-Amz-Target=SWBExternalService.DescribePermissionSetProvisioningStatus',
    '/#X-Amz-Target=SWBExternalService.DescribePermissionSetProvisioningStatus',
    'POST',
  ] as const
}

export function usePostXAmzTargetSWBExternalServiceDescribePermissionSetProvisioningStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.DescribePermissionSetProvisioningStatus']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.DescribePermissionSetProvisioningStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DescribePermissionSetProvisioningStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DescribePermissionSetProvisioningStatus']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetSWBExternalServiceDescribePermissionSetProvisioningStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SWBExternalService.DescribePermissionSetProvisioningStatus']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.DescribePermissionSetProvisioningStatus']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.DescribePermissionSetProvisioningStatus']['post']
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
              (typeof client)['#X-Amz-Target=SWBExternalService.DescribePermissionSetProvisioningStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.DescribePermissionSetProvisioningStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SWBExternalService.DescribePermissionSetProvisioningStatus'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSWBExternalServiceDetachCustomerManagedPolicyReferenceFromPermissionSetKey() {
  return [
    '#X-Amz-Target=SWBExternalService.DetachCustomerManagedPolicyReferenceFromPermissionSet',
    '/#X-Amz-Target=SWBExternalService.DetachCustomerManagedPolicyReferenceFromPermissionSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetSWBExternalServiceDetachCustomerManagedPolicyReferenceFromPermissionSet<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.DetachCustomerManagedPolicyReferenceFromPermissionSet']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.DetachCustomerManagedPolicyReferenceFromPermissionSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DetachCustomerManagedPolicyReferenceFromPermissionSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DetachCustomerManagedPolicyReferenceFromPermissionSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetSWBExternalServiceDetachCustomerManagedPolicyReferenceFromPermissionSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SWBExternalService.DetachCustomerManagedPolicyReferenceFromPermissionSet']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.DetachCustomerManagedPolicyReferenceFromPermissionSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.DetachCustomerManagedPolicyReferenceFromPermissionSet']['post']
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
              (typeof client)['#X-Amz-Target=SWBExternalService.DetachCustomerManagedPolicyReferenceFromPermissionSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.DetachCustomerManagedPolicyReferenceFromPermissionSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SWBExternalService.DetachCustomerManagedPolicyReferenceFromPermissionSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSWBExternalServiceDetachManagedPolicyFromPermissionSetKey() {
  return [
    '#X-Amz-Target=SWBExternalService.DetachManagedPolicyFromPermissionSet',
    '/#X-Amz-Target=SWBExternalService.DetachManagedPolicyFromPermissionSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetSWBExternalServiceDetachManagedPolicyFromPermissionSet<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.DetachManagedPolicyFromPermissionSet']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.DetachManagedPolicyFromPermissionSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DetachManagedPolicyFromPermissionSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DetachManagedPolicyFromPermissionSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetSWBExternalServiceDetachManagedPolicyFromPermissionSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SWBExternalService.DetachManagedPolicyFromPermissionSet']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.DetachManagedPolicyFromPermissionSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.DetachManagedPolicyFromPermissionSet']['post']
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
              (typeof client)['#X-Amz-Target=SWBExternalService.DetachManagedPolicyFromPermissionSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.DetachManagedPolicyFromPermissionSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SWBExternalService.DetachManagedPolicyFromPermissionSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSWBExternalServiceGetInlinePolicyForPermissionSetKey() {
  return [
    '#X-Amz-Target=SWBExternalService.GetInlinePolicyForPermissionSet',
    '/#X-Amz-Target=SWBExternalService.GetInlinePolicyForPermissionSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetSWBExternalServiceGetInlinePolicyForPermissionSet<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.GetInlinePolicyForPermissionSet']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.GetInlinePolicyForPermissionSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.GetInlinePolicyForPermissionSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.GetInlinePolicyForPermissionSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetSWBExternalServiceGetInlinePolicyForPermissionSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SWBExternalService.GetInlinePolicyForPermissionSet']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.GetInlinePolicyForPermissionSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.GetInlinePolicyForPermissionSet']['post']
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
              (typeof client)['#X-Amz-Target=SWBExternalService.GetInlinePolicyForPermissionSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.GetInlinePolicyForPermissionSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SWBExternalService.GetInlinePolicyForPermissionSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSWBExternalServiceGetPermissionsBoundaryForPermissionSetKey() {
  return [
    '#X-Amz-Target=SWBExternalService.GetPermissionsBoundaryForPermissionSet',
    '/#X-Amz-Target=SWBExternalService.GetPermissionsBoundaryForPermissionSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetSWBExternalServiceGetPermissionsBoundaryForPermissionSet<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.GetPermissionsBoundaryForPermissionSet']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.GetPermissionsBoundaryForPermissionSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.GetPermissionsBoundaryForPermissionSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.GetPermissionsBoundaryForPermissionSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetSWBExternalServiceGetPermissionsBoundaryForPermissionSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SWBExternalService.GetPermissionsBoundaryForPermissionSet']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.GetPermissionsBoundaryForPermissionSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.GetPermissionsBoundaryForPermissionSet']['post']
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
              (typeof client)['#X-Amz-Target=SWBExternalService.GetPermissionsBoundaryForPermissionSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.GetPermissionsBoundaryForPermissionSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SWBExternalService.GetPermissionsBoundaryForPermissionSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSWBExternalServiceListAccountAssignmentCreationStatusKey() {
  return [
    '#X-Amz-Target=SWBExternalService.ListAccountAssignmentCreationStatus',
    '/#X-Amz-Target=SWBExternalService.ListAccountAssignmentCreationStatus',
    'POST',
  ] as const
}

export function usePostXAmzTargetSWBExternalServiceListAccountAssignmentCreationStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignmentCreationStatus']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignmentCreationStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignmentCreationStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignmentCreationStatus']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetSWBExternalServiceListAccountAssignmentCreationStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignmentCreationStatus']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignmentCreationStatus']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignmentCreationStatus']['post']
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
              (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignmentCreationStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignmentCreationStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SWBExternalService.ListAccountAssignmentCreationStatus'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSWBExternalServiceListAccountAssignmentDeletionStatusKey() {
  return [
    '#X-Amz-Target=SWBExternalService.ListAccountAssignmentDeletionStatus',
    '/#X-Amz-Target=SWBExternalService.ListAccountAssignmentDeletionStatus',
    'POST',
  ] as const
}

export function usePostXAmzTargetSWBExternalServiceListAccountAssignmentDeletionStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignmentDeletionStatus']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignmentDeletionStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignmentDeletionStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignmentDeletionStatus']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetSWBExternalServiceListAccountAssignmentDeletionStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignmentDeletionStatus']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignmentDeletionStatus']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignmentDeletionStatus']['post']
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
              (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignmentDeletionStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignmentDeletionStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SWBExternalService.ListAccountAssignmentDeletionStatus'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSWBExternalServiceListAccountAssignmentsKey() {
  return [
    '#X-Amz-Target=SWBExternalService.ListAccountAssignments',
    '/#X-Amz-Target=SWBExternalService.ListAccountAssignments',
    'POST',
  ] as const
}

export function usePostXAmzTargetSWBExternalServiceListAccountAssignments<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignments']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignments']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignments']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSWBExternalServiceListAccountAssignmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignments']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignments']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignments']['post']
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
              (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignments']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SWBExternalService.ListAccountAssignments'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSWBExternalServiceListAccountsForProvisionedPermissionSetKey() {
  return [
    '#X-Amz-Target=SWBExternalService.ListAccountsForProvisionedPermissionSet',
    '/#X-Amz-Target=SWBExternalService.ListAccountsForProvisionedPermissionSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetSWBExternalServiceListAccountsForProvisionedPermissionSet<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountsForProvisionedPermissionSet']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountsForProvisionedPermissionSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountsForProvisionedPermissionSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountsForProvisionedPermissionSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetSWBExternalServiceListAccountsForProvisionedPermissionSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountsForProvisionedPermissionSet']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountsForProvisionedPermissionSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountsForProvisionedPermissionSet']['post']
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
              (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountsForProvisionedPermissionSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountsForProvisionedPermissionSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SWBExternalService.ListAccountsForProvisionedPermissionSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSWBExternalServiceListCustomerManagedPolicyReferencesInPermissionSetKey() {
  return [
    '#X-Amz-Target=SWBExternalService.ListCustomerManagedPolicyReferencesInPermissionSet',
    '/#X-Amz-Target=SWBExternalService.ListCustomerManagedPolicyReferencesInPermissionSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetSWBExternalServiceListCustomerManagedPolicyReferencesInPermissionSet<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListCustomerManagedPolicyReferencesInPermissionSet']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.ListCustomerManagedPolicyReferencesInPermissionSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListCustomerManagedPolicyReferencesInPermissionSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListCustomerManagedPolicyReferencesInPermissionSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetSWBExternalServiceListCustomerManagedPolicyReferencesInPermissionSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SWBExternalService.ListCustomerManagedPolicyReferencesInPermissionSet']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.ListCustomerManagedPolicyReferencesInPermissionSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.ListCustomerManagedPolicyReferencesInPermissionSet']['post']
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
              (typeof client)['#X-Amz-Target=SWBExternalService.ListCustomerManagedPolicyReferencesInPermissionSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.ListCustomerManagedPolicyReferencesInPermissionSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SWBExternalService.ListCustomerManagedPolicyReferencesInPermissionSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSWBExternalServiceListInstancesKey() {
  return [
    '#X-Amz-Target=SWBExternalService.ListInstances',
    '/#X-Amz-Target=SWBExternalService.ListInstances',
    'POST',
  ] as const
}

export function usePostXAmzTargetSWBExternalServiceListInstances<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.ListInstances']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.ListInstances']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SWBExternalService.ListInstances']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListInstances']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSWBExternalServiceListInstancesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.ListInstances']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.ListInstances']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.ListInstances']['post']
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
              (typeof client)['#X-Amz-Target=SWBExternalService.ListInstances']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.ListInstances']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SWBExternalService.ListInstances'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSWBExternalServiceListManagedPoliciesInPermissionSetKey() {
  return [
    '#X-Amz-Target=SWBExternalService.ListManagedPoliciesInPermissionSet',
    '/#X-Amz-Target=SWBExternalService.ListManagedPoliciesInPermissionSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetSWBExternalServiceListManagedPoliciesInPermissionSet<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListManagedPoliciesInPermissionSet']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.ListManagedPoliciesInPermissionSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListManagedPoliciesInPermissionSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListManagedPoliciesInPermissionSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetSWBExternalServiceListManagedPoliciesInPermissionSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SWBExternalService.ListManagedPoliciesInPermissionSet']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.ListManagedPoliciesInPermissionSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.ListManagedPoliciesInPermissionSet']['post']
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
              (typeof client)['#X-Amz-Target=SWBExternalService.ListManagedPoliciesInPermissionSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.ListManagedPoliciesInPermissionSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SWBExternalService.ListManagedPoliciesInPermissionSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSWBExternalServiceListPermissionSetProvisioningStatusKey() {
  return [
    '#X-Amz-Target=SWBExternalService.ListPermissionSetProvisioningStatus',
    '/#X-Amz-Target=SWBExternalService.ListPermissionSetProvisioningStatus',
    'POST',
  ] as const
}

export function usePostXAmzTargetSWBExternalServiceListPermissionSetProvisioningStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSetProvisioningStatus']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSetProvisioningStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSetProvisioningStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSetProvisioningStatus']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetSWBExternalServiceListPermissionSetProvisioningStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSetProvisioningStatus']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSetProvisioningStatus']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSetProvisioningStatus']['post']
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
              (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSetProvisioningStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSetProvisioningStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SWBExternalService.ListPermissionSetProvisioningStatus'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSWBExternalServiceListPermissionSetsKey() {
  return [
    '#X-Amz-Target=SWBExternalService.ListPermissionSets',
    '/#X-Amz-Target=SWBExternalService.ListPermissionSets',
    'POST',
  ] as const
}

export function usePostXAmzTargetSWBExternalServiceListPermissionSets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSets']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSets']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSets']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSWBExternalServiceListPermissionSetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSets']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSets']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSets']['post']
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
              (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SWBExternalService.ListPermissionSets'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSWBExternalServiceListPermissionSetsProvisionedToAccountKey() {
  return [
    '#X-Amz-Target=SWBExternalService.ListPermissionSetsProvisionedToAccount',
    '/#X-Amz-Target=SWBExternalService.ListPermissionSetsProvisionedToAccount',
    'POST',
  ] as const
}

export function usePostXAmzTargetSWBExternalServiceListPermissionSetsProvisionedToAccount<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSetsProvisionedToAccount']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSetsProvisionedToAccount']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSetsProvisionedToAccount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSetsProvisionedToAccount']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetSWBExternalServiceListPermissionSetsProvisionedToAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSetsProvisionedToAccount']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSetsProvisionedToAccount']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSetsProvisionedToAccount']['post']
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
              (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSetsProvisionedToAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSetsProvisionedToAccount']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SWBExternalService.ListPermissionSetsProvisionedToAccount'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSWBExternalServiceListTagsForResourceKey() {
  return [
    '#X-Amz-Target=SWBExternalService.ListTagsForResource',
    '/#X-Amz-Target=SWBExternalService.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetSWBExternalServiceListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.ListTagsForResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSWBExternalServiceListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SWBExternalService.ListTagsForResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.ListTagsForResource']['post']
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
              (typeof client)['#X-Amz-Target=SWBExternalService.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SWBExternalService.ListTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSWBExternalServiceProvisionPermissionSetKey() {
  return [
    '#X-Amz-Target=SWBExternalService.ProvisionPermissionSet',
    '/#X-Amz-Target=SWBExternalService.ProvisionPermissionSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetSWBExternalServiceProvisionPermissionSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.ProvisionPermissionSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.ProvisionPermissionSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ProvisionPermissionSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ProvisionPermissionSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSWBExternalServiceProvisionPermissionSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SWBExternalService.ProvisionPermissionSet']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.ProvisionPermissionSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.ProvisionPermissionSet']['post']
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
              (typeof client)['#X-Amz-Target=SWBExternalService.ProvisionPermissionSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.ProvisionPermissionSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SWBExternalService.ProvisionPermissionSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSWBExternalServicePutInlinePolicyToPermissionSetKey() {
  return [
    '#X-Amz-Target=SWBExternalService.PutInlinePolicyToPermissionSet',
    '/#X-Amz-Target=SWBExternalService.PutInlinePolicyToPermissionSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetSWBExternalServicePutInlinePolicyToPermissionSet<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.PutInlinePolicyToPermissionSet']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.PutInlinePolicyToPermissionSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.PutInlinePolicyToPermissionSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.PutInlinePolicyToPermissionSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSWBExternalServicePutInlinePolicyToPermissionSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SWBExternalService.PutInlinePolicyToPermissionSet']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.PutInlinePolicyToPermissionSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.PutInlinePolicyToPermissionSet']['post']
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
              (typeof client)['#X-Amz-Target=SWBExternalService.PutInlinePolicyToPermissionSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.PutInlinePolicyToPermissionSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SWBExternalService.PutInlinePolicyToPermissionSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSWBExternalServicePutPermissionsBoundaryToPermissionSetKey() {
  return [
    '#X-Amz-Target=SWBExternalService.PutPermissionsBoundaryToPermissionSet',
    '/#X-Amz-Target=SWBExternalService.PutPermissionsBoundaryToPermissionSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetSWBExternalServicePutPermissionsBoundaryToPermissionSet<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.PutPermissionsBoundaryToPermissionSet']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.PutPermissionsBoundaryToPermissionSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.PutPermissionsBoundaryToPermissionSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.PutPermissionsBoundaryToPermissionSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetSWBExternalServicePutPermissionsBoundaryToPermissionSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SWBExternalService.PutPermissionsBoundaryToPermissionSet']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.PutPermissionsBoundaryToPermissionSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.PutPermissionsBoundaryToPermissionSet']['post']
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
              (typeof client)['#X-Amz-Target=SWBExternalService.PutPermissionsBoundaryToPermissionSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.PutPermissionsBoundaryToPermissionSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SWBExternalService.PutPermissionsBoundaryToPermissionSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSWBExternalServiceTagResourceKey() {
  return [
    '#X-Amz-Target=SWBExternalService.TagResource',
    '/#X-Amz-Target=SWBExternalService.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetSWBExternalServiceTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.TagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SWBExternalService.TagResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.TagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSWBExternalServiceTagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.TagResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=SWBExternalService.TagResource']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.TagResource']['post']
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
              (typeof client)['#X-Amz-Target=SWBExternalService.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SWBExternalService.TagResource'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSWBExternalServiceUntagResourceKey() {
  return [
    '#X-Amz-Target=SWBExternalService.UntagResource',
    '/#X-Amz-Target=SWBExternalService.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetSWBExternalServiceUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SWBExternalService.UntagResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.UntagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSWBExternalServiceUntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.UntagResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.UntagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.UntagResource']['post']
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
              (typeof client)['#X-Amz-Target=SWBExternalService.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=SWBExternalService.UntagResource'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSWBExternalServiceUpdateInstanceAccessControlAttributeConfigurationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.UpdateInstanceAccessControlAttributeConfiguration',
    '/#X-Amz-Target=SWBExternalService.UpdateInstanceAccessControlAttributeConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetSWBExternalServiceUpdateInstanceAccessControlAttributeConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.UpdateInstanceAccessControlAttributeConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.UpdateInstanceAccessControlAttributeConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.UpdateInstanceAccessControlAttributeConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.UpdateInstanceAccessControlAttributeConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostXAmzTargetSWBExternalServiceUpdateInstanceAccessControlAttributeConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SWBExternalService.UpdateInstanceAccessControlAttributeConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.UpdateInstanceAccessControlAttributeConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.UpdateInstanceAccessControlAttributeConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=SWBExternalService.UpdateInstanceAccessControlAttributeConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.UpdateInstanceAccessControlAttributeConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SWBExternalService.UpdateInstanceAccessControlAttributeConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetSWBExternalServiceUpdatePermissionSetKey() {
  return [
    '#X-Amz-Target=SWBExternalService.UpdatePermissionSet',
    '/#X-Amz-Target=SWBExternalService.UpdatePermissionSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetSWBExternalServiceUpdatePermissionSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.UpdatePermissionSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.UpdatePermissionSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.UpdatePermissionSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.UpdatePermissionSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetSWBExternalServiceUpdatePermissionSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=SWBExternalService.UpdatePermissionSet']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.UpdatePermissionSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=SWBExternalService.UpdatePermissionSet']['post']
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
              (typeof client)['#X-Amz-Target=SWBExternalService.UpdatePermissionSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.UpdatePermissionSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=SWBExternalService.UpdatePermissionSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
