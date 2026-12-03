import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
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

export function getPostXAmzTargetSWBExternalServiceAttachCustomerManagedPolicyReferenceToPermissionSetMutationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.AttachCustomerManagedPolicyReferenceToPermissionSet',
    '/#X-Amz-Target=SWBExternalService.AttachCustomerManagedPolicyReferenceToPermissionSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetSWBExternalServiceAttachCustomerManagedPolicyReferenceToPermissionSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.AttachCustomerManagedPolicyReferenceToPermissionSet']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.AttachCustomerManagedPolicyReferenceToPermissionSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.AttachCustomerManagedPolicyReferenceToPermissionSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.AttachCustomerManagedPolicyReferenceToPermissionSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetSWBExternalServiceAttachCustomerManagedPolicyReferenceToPermissionSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SWBExternalService.AttachCustomerManagedPolicyReferenceToPermissionSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SWBExternalService.AttachCustomerManagedPolicyReferenceToPermissionSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.AttachCustomerManagedPolicyReferenceToPermissionSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.AttachCustomerManagedPolicyReferenceToPermissionSet']['post']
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
    getPostXAmzTargetSWBExternalServiceAttachCustomerManagedPolicyReferenceToPermissionSetMutationOptions<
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

export function getPostXAmzTargetSWBExternalServiceAttachManagedPolicyToPermissionSetMutationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.AttachManagedPolicyToPermissionSet',
    '/#X-Amz-Target=SWBExternalService.AttachManagedPolicyToPermissionSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetSWBExternalServiceAttachManagedPolicyToPermissionSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.AttachManagedPolicyToPermissionSet']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.AttachManagedPolicyToPermissionSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.AttachManagedPolicyToPermissionSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.AttachManagedPolicyToPermissionSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSWBExternalServiceAttachManagedPolicyToPermissionSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SWBExternalService.AttachManagedPolicyToPermissionSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SWBExternalService.AttachManagedPolicyToPermissionSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.AttachManagedPolicyToPermissionSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.AttachManagedPolicyToPermissionSet']['post']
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
    getPostXAmzTargetSWBExternalServiceAttachManagedPolicyToPermissionSetMutationOptions<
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

export function getPostXAmzTargetSWBExternalServiceCreateAccountAssignmentMutationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.CreateAccountAssignment',
    '/#X-Amz-Target=SWBExternalService.CreateAccountAssignment',
    'POST',
  ] as const
}

export function getPostXAmzTargetSWBExternalServiceCreateAccountAssignmentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.CreateAccountAssignment']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.CreateAccountAssignment']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.CreateAccountAssignment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.CreateAccountAssignment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSWBExternalServiceCreateAccountAssignmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SWBExternalService.CreateAccountAssignment'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SWBExternalService.CreateAccountAssignment']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.CreateAccountAssignment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.CreateAccountAssignment']['post']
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
    getPostXAmzTargetSWBExternalServiceCreateAccountAssignmentMutationOptions<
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

export function getPostXAmzTargetSWBExternalServiceCreateInstanceAccessControlAttributeConfigurationMutationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.CreateInstanceAccessControlAttributeConfiguration',
    '/#X-Amz-Target=SWBExternalService.CreateInstanceAccessControlAttributeConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetSWBExternalServiceCreateInstanceAccessControlAttributeConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.CreateInstanceAccessControlAttributeConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.CreateInstanceAccessControlAttributeConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.CreateInstanceAccessControlAttributeConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.CreateInstanceAccessControlAttributeConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetSWBExternalServiceCreateInstanceAccessControlAttributeConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SWBExternalService.CreateInstanceAccessControlAttributeConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SWBExternalService.CreateInstanceAccessControlAttributeConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.CreateInstanceAccessControlAttributeConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.CreateInstanceAccessControlAttributeConfiguration']['post']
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
    getPostXAmzTargetSWBExternalServiceCreateInstanceAccessControlAttributeConfigurationMutationOptions<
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

export function getPostXAmzTargetSWBExternalServiceCreatePermissionSetMutationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.CreatePermissionSet',
    '/#X-Amz-Target=SWBExternalService.CreatePermissionSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetSWBExternalServiceCreatePermissionSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.CreatePermissionSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.CreatePermissionSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.CreatePermissionSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.CreatePermissionSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSWBExternalServiceCreatePermissionSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SWBExternalService.CreatePermissionSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetSWBExternalServiceCreatePermissionSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.CreatePermissionSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SWBExternalService.CreatePermissionSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.CreatePermissionSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.CreatePermissionSet']['post']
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
  const mutationDefaults = getPostXAmzTargetSWBExternalServiceCreatePermissionSetMutationOptions<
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

export function getPostXAmzTargetSWBExternalServiceDeleteAccountAssignmentMutationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.DeleteAccountAssignment',
    '/#X-Amz-Target=SWBExternalService.DeleteAccountAssignment',
    'POST',
  ] as const
}

export function getPostXAmzTargetSWBExternalServiceDeleteAccountAssignmentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.DeleteAccountAssignment']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.DeleteAccountAssignment']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DeleteAccountAssignment']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DeleteAccountAssignment']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSWBExternalServiceDeleteAccountAssignmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SWBExternalService.DeleteAccountAssignment'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SWBExternalService.DeleteAccountAssignment']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.DeleteAccountAssignment']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.DeleteAccountAssignment']['post']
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
    getPostXAmzTargetSWBExternalServiceDeleteAccountAssignmentMutationOptions<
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

export function getPostXAmzTargetSWBExternalServiceDeleteInlinePolicyFromPermissionSetMutationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.DeleteInlinePolicyFromPermissionSet',
    '/#X-Amz-Target=SWBExternalService.DeleteInlinePolicyFromPermissionSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetSWBExternalServiceDeleteInlinePolicyFromPermissionSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.DeleteInlinePolicyFromPermissionSet']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.DeleteInlinePolicyFromPermissionSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DeleteInlinePolicyFromPermissionSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DeleteInlinePolicyFromPermissionSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetSWBExternalServiceDeleteInlinePolicyFromPermissionSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SWBExternalService.DeleteInlinePolicyFromPermissionSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SWBExternalService.DeleteInlinePolicyFromPermissionSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.DeleteInlinePolicyFromPermissionSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.DeleteInlinePolicyFromPermissionSet']['post']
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
    getPostXAmzTargetSWBExternalServiceDeleteInlinePolicyFromPermissionSetMutationOptions<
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

export function getPostXAmzTargetSWBExternalServiceDeleteInstanceAccessControlAttributeConfigurationMutationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.DeleteInstanceAccessControlAttributeConfiguration',
    '/#X-Amz-Target=SWBExternalService.DeleteInstanceAccessControlAttributeConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetSWBExternalServiceDeleteInstanceAccessControlAttributeConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.DeleteInstanceAccessControlAttributeConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.DeleteInstanceAccessControlAttributeConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DeleteInstanceAccessControlAttributeConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DeleteInstanceAccessControlAttributeConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetSWBExternalServiceDeleteInstanceAccessControlAttributeConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SWBExternalService.DeleteInstanceAccessControlAttributeConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SWBExternalService.DeleteInstanceAccessControlAttributeConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.DeleteInstanceAccessControlAttributeConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.DeleteInstanceAccessControlAttributeConfiguration']['post']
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
    getPostXAmzTargetSWBExternalServiceDeleteInstanceAccessControlAttributeConfigurationMutationOptions<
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

export function getPostXAmzTargetSWBExternalServiceDeletePermissionSetMutationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.DeletePermissionSet',
    '/#X-Amz-Target=SWBExternalService.DeletePermissionSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetSWBExternalServiceDeletePermissionSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.DeletePermissionSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.DeletePermissionSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DeletePermissionSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DeletePermissionSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSWBExternalServiceDeletePermissionSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SWBExternalService.DeletePermissionSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetSWBExternalServiceDeletePermissionSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.DeletePermissionSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SWBExternalService.DeletePermissionSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.DeletePermissionSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.DeletePermissionSet']['post']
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
  const mutationDefaults = getPostXAmzTargetSWBExternalServiceDeletePermissionSetMutationOptions<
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

export function getPostXAmzTargetSWBExternalServiceDeletePermissionsBoundaryFromPermissionSetMutationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.DeletePermissionsBoundaryFromPermissionSet',
    '/#X-Amz-Target=SWBExternalService.DeletePermissionsBoundaryFromPermissionSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetSWBExternalServiceDeletePermissionsBoundaryFromPermissionSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.DeletePermissionsBoundaryFromPermissionSet']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.DeletePermissionsBoundaryFromPermissionSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DeletePermissionsBoundaryFromPermissionSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DeletePermissionsBoundaryFromPermissionSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetSWBExternalServiceDeletePermissionsBoundaryFromPermissionSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SWBExternalService.DeletePermissionsBoundaryFromPermissionSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SWBExternalService.DeletePermissionsBoundaryFromPermissionSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.DeletePermissionsBoundaryFromPermissionSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.DeletePermissionsBoundaryFromPermissionSet']['post']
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
    getPostXAmzTargetSWBExternalServiceDeletePermissionsBoundaryFromPermissionSetMutationOptions<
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

export function getPostXAmzTargetSWBExternalServiceDescribeAccountAssignmentCreationStatusMutationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentCreationStatus',
    '/#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentCreationStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetSWBExternalServiceDescribeAccountAssignmentCreationStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentCreationStatus']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentCreationStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentCreationStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentCreationStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetSWBExternalServiceDescribeAccountAssignmentCreationStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentCreationStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentCreationStatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentCreationStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentCreationStatus']['post']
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
    getPostXAmzTargetSWBExternalServiceDescribeAccountAssignmentCreationStatusMutationOptions<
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

export function getPostXAmzTargetSWBExternalServiceDescribeAccountAssignmentDeletionStatusMutationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentDeletionStatus',
    '/#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentDeletionStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetSWBExternalServiceDescribeAccountAssignmentDeletionStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentDeletionStatus']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentDeletionStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentDeletionStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentDeletionStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetSWBExternalServiceDescribeAccountAssignmentDeletionStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentDeletionStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentDeletionStatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentDeletionStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.DescribeAccountAssignmentDeletionStatus']['post']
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
    getPostXAmzTargetSWBExternalServiceDescribeAccountAssignmentDeletionStatusMutationOptions<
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

export function getPostXAmzTargetSWBExternalServiceDescribeInstanceAccessControlAttributeConfigurationMutationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.DescribeInstanceAccessControlAttributeConfiguration',
    '/#X-Amz-Target=SWBExternalService.DescribeInstanceAccessControlAttributeConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetSWBExternalServiceDescribeInstanceAccessControlAttributeConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.DescribeInstanceAccessControlAttributeConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.DescribeInstanceAccessControlAttributeConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DescribeInstanceAccessControlAttributeConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DescribeInstanceAccessControlAttributeConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetSWBExternalServiceDescribeInstanceAccessControlAttributeConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SWBExternalService.DescribeInstanceAccessControlAttributeConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SWBExternalService.DescribeInstanceAccessControlAttributeConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.DescribeInstanceAccessControlAttributeConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.DescribeInstanceAccessControlAttributeConfiguration']['post']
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
    getPostXAmzTargetSWBExternalServiceDescribeInstanceAccessControlAttributeConfigurationMutationOptions<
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

export function getPostXAmzTargetSWBExternalServiceDescribePermissionSetMutationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.DescribePermissionSet',
    '/#X-Amz-Target=SWBExternalService.DescribePermissionSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetSWBExternalServiceDescribePermissionSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.DescribePermissionSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.DescribePermissionSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DescribePermissionSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DescribePermissionSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSWBExternalServiceDescribePermissionSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SWBExternalService.DescribePermissionSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetSWBExternalServiceDescribePermissionSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.DescribePermissionSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SWBExternalService.DescribePermissionSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.DescribePermissionSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.DescribePermissionSet']['post']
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
  const mutationDefaults = getPostXAmzTargetSWBExternalServiceDescribePermissionSetMutationOptions<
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

export function getPostXAmzTargetSWBExternalServiceDescribePermissionSetProvisioningStatusMutationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.DescribePermissionSetProvisioningStatus',
    '/#X-Amz-Target=SWBExternalService.DescribePermissionSetProvisioningStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetSWBExternalServiceDescribePermissionSetProvisioningStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.DescribePermissionSetProvisioningStatus']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.DescribePermissionSetProvisioningStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DescribePermissionSetProvisioningStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DescribePermissionSetProvisioningStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetSWBExternalServiceDescribePermissionSetProvisioningStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SWBExternalService.DescribePermissionSetProvisioningStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SWBExternalService.DescribePermissionSetProvisioningStatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.DescribePermissionSetProvisioningStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.DescribePermissionSetProvisioningStatus']['post']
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
    getPostXAmzTargetSWBExternalServiceDescribePermissionSetProvisioningStatusMutationOptions<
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

export function getPostXAmzTargetSWBExternalServiceDetachCustomerManagedPolicyReferenceFromPermissionSetMutationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.DetachCustomerManagedPolicyReferenceFromPermissionSet',
    '/#X-Amz-Target=SWBExternalService.DetachCustomerManagedPolicyReferenceFromPermissionSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetSWBExternalServiceDetachCustomerManagedPolicyReferenceFromPermissionSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.DetachCustomerManagedPolicyReferenceFromPermissionSet']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.DetachCustomerManagedPolicyReferenceFromPermissionSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DetachCustomerManagedPolicyReferenceFromPermissionSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DetachCustomerManagedPolicyReferenceFromPermissionSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetSWBExternalServiceDetachCustomerManagedPolicyReferenceFromPermissionSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SWBExternalService.DetachCustomerManagedPolicyReferenceFromPermissionSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SWBExternalService.DetachCustomerManagedPolicyReferenceFromPermissionSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.DetachCustomerManagedPolicyReferenceFromPermissionSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.DetachCustomerManagedPolicyReferenceFromPermissionSet']['post']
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
    getPostXAmzTargetSWBExternalServiceDetachCustomerManagedPolicyReferenceFromPermissionSetMutationOptions<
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

export function getPostXAmzTargetSWBExternalServiceDetachManagedPolicyFromPermissionSetMutationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.DetachManagedPolicyFromPermissionSet',
    '/#X-Amz-Target=SWBExternalService.DetachManagedPolicyFromPermissionSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetSWBExternalServiceDetachManagedPolicyFromPermissionSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.DetachManagedPolicyFromPermissionSet']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.DetachManagedPolicyFromPermissionSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DetachManagedPolicyFromPermissionSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.DetachManagedPolicyFromPermissionSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetSWBExternalServiceDetachManagedPolicyFromPermissionSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SWBExternalService.DetachManagedPolicyFromPermissionSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SWBExternalService.DetachManagedPolicyFromPermissionSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.DetachManagedPolicyFromPermissionSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.DetachManagedPolicyFromPermissionSet']['post']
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
    getPostXAmzTargetSWBExternalServiceDetachManagedPolicyFromPermissionSetMutationOptions<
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

export function getPostXAmzTargetSWBExternalServiceGetInlinePolicyForPermissionSetMutationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.GetInlinePolicyForPermissionSet',
    '/#X-Amz-Target=SWBExternalService.GetInlinePolicyForPermissionSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetSWBExternalServiceGetInlinePolicyForPermissionSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.GetInlinePolicyForPermissionSet']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.GetInlinePolicyForPermissionSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.GetInlinePolicyForPermissionSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.GetInlinePolicyForPermissionSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSWBExternalServiceGetInlinePolicyForPermissionSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SWBExternalService.GetInlinePolicyForPermissionSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SWBExternalService.GetInlinePolicyForPermissionSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.GetInlinePolicyForPermissionSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.GetInlinePolicyForPermissionSet']['post']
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
    getPostXAmzTargetSWBExternalServiceGetInlinePolicyForPermissionSetMutationOptions<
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

export function getPostXAmzTargetSWBExternalServiceGetPermissionsBoundaryForPermissionSetMutationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.GetPermissionsBoundaryForPermissionSet',
    '/#X-Amz-Target=SWBExternalService.GetPermissionsBoundaryForPermissionSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetSWBExternalServiceGetPermissionsBoundaryForPermissionSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.GetPermissionsBoundaryForPermissionSet']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.GetPermissionsBoundaryForPermissionSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.GetPermissionsBoundaryForPermissionSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.GetPermissionsBoundaryForPermissionSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetSWBExternalServiceGetPermissionsBoundaryForPermissionSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SWBExternalService.GetPermissionsBoundaryForPermissionSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SWBExternalService.GetPermissionsBoundaryForPermissionSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.GetPermissionsBoundaryForPermissionSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.GetPermissionsBoundaryForPermissionSet']['post']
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
    getPostXAmzTargetSWBExternalServiceGetPermissionsBoundaryForPermissionSetMutationOptions<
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

export function getPostXAmzTargetSWBExternalServiceListAccountAssignmentCreationStatusMutationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.ListAccountAssignmentCreationStatus',
    '/#X-Amz-Target=SWBExternalService.ListAccountAssignmentCreationStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetSWBExternalServiceListAccountAssignmentCreationStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignmentCreationStatus']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignmentCreationStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignmentCreationStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignmentCreationStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetSWBExternalServiceListAccountAssignmentCreationStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SWBExternalService.ListAccountAssignmentCreationStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignmentCreationStatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignmentCreationStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignmentCreationStatus']['post']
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
    getPostXAmzTargetSWBExternalServiceListAccountAssignmentCreationStatusMutationOptions<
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

export function getPostXAmzTargetSWBExternalServiceListAccountAssignmentDeletionStatusMutationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.ListAccountAssignmentDeletionStatus',
    '/#X-Amz-Target=SWBExternalService.ListAccountAssignmentDeletionStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetSWBExternalServiceListAccountAssignmentDeletionStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignmentDeletionStatus']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignmentDeletionStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignmentDeletionStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignmentDeletionStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetSWBExternalServiceListAccountAssignmentDeletionStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SWBExternalService.ListAccountAssignmentDeletionStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignmentDeletionStatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignmentDeletionStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignmentDeletionStatus']['post']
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
    getPostXAmzTargetSWBExternalServiceListAccountAssignmentDeletionStatusMutationOptions<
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

export function getPostXAmzTargetSWBExternalServiceListAccountAssignmentsMutationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.ListAccountAssignments',
    '/#X-Amz-Target=SWBExternalService.ListAccountAssignments',
    'POST',
  ] as const
}

export function getPostXAmzTargetSWBExternalServiceListAccountAssignmentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignments']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSWBExternalServiceListAccountAssignmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SWBExternalService.ListAccountAssignments'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetSWBExternalServiceListAccountAssignments<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignments']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignments']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountAssignments']['post']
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
  const mutationDefaults = getPostXAmzTargetSWBExternalServiceListAccountAssignmentsMutationOptions<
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

export function getPostXAmzTargetSWBExternalServiceListAccountsForProvisionedPermissionSetMutationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.ListAccountsForProvisionedPermissionSet',
    '/#X-Amz-Target=SWBExternalService.ListAccountsForProvisionedPermissionSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetSWBExternalServiceListAccountsForProvisionedPermissionSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountsForProvisionedPermissionSet']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountsForProvisionedPermissionSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountsForProvisionedPermissionSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountsForProvisionedPermissionSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetSWBExternalServiceListAccountsForProvisionedPermissionSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SWBExternalService.ListAccountsForProvisionedPermissionSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountsForProvisionedPermissionSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountsForProvisionedPermissionSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.ListAccountsForProvisionedPermissionSet']['post']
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
    getPostXAmzTargetSWBExternalServiceListAccountsForProvisionedPermissionSetMutationOptions<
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

export function getPostXAmzTargetSWBExternalServiceListCustomerManagedPolicyReferencesInPermissionSetMutationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.ListCustomerManagedPolicyReferencesInPermissionSet',
    '/#X-Amz-Target=SWBExternalService.ListCustomerManagedPolicyReferencesInPermissionSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetSWBExternalServiceListCustomerManagedPolicyReferencesInPermissionSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListCustomerManagedPolicyReferencesInPermissionSet']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.ListCustomerManagedPolicyReferencesInPermissionSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListCustomerManagedPolicyReferencesInPermissionSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListCustomerManagedPolicyReferencesInPermissionSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetSWBExternalServiceListCustomerManagedPolicyReferencesInPermissionSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SWBExternalService.ListCustomerManagedPolicyReferencesInPermissionSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SWBExternalService.ListCustomerManagedPolicyReferencesInPermissionSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.ListCustomerManagedPolicyReferencesInPermissionSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.ListCustomerManagedPolicyReferencesInPermissionSet']['post']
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
    getPostXAmzTargetSWBExternalServiceListCustomerManagedPolicyReferencesInPermissionSetMutationOptions<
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

export function getPostXAmzTargetSWBExternalServiceListInstancesMutationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.ListInstances',
    '/#X-Amz-Target=SWBExternalService.ListInstances',
    'POST',
  ] as const
}

export function getPostXAmzTargetSWBExternalServiceListInstancesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.ListInstances']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.ListInstances']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SWBExternalService.ListInstances']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListInstances']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSWBExternalServiceListInstancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SWBExternalService.ListInstances'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetSWBExternalServiceListInstances<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.ListInstances']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.ListInstances']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.ListInstances']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.ListInstances']['post']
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
  const mutationDefaults = getPostXAmzTargetSWBExternalServiceListInstancesMutationOptions<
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

export function getPostXAmzTargetSWBExternalServiceListManagedPoliciesInPermissionSetMutationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.ListManagedPoliciesInPermissionSet',
    '/#X-Amz-Target=SWBExternalService.ListManagedPoliciesInPermissionSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetSWBExternalServiceListManagedPoliciesInPermissionSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListManagedPoliciesInPermissionSet']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.ListManagedPoliciesInPermissionSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListManagedPoliciesInPermissionSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListManagedPoliciesInPermissionSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSWBExternalServiceListManagedPoliciesInPermissionSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SWBExternalService.ListManagedPoliciesInPermissionSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SWBExternalService.ListManagedPoliciesInPermissionSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.ListManagedPoliciesInPermissionSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.ListManagedPoliciesInPermissionSet']['post']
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
    getPostXAmzTargetSWBExternalServiceListManagedPoliciesInPermissionSetMutationOptions<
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

export function getPostXAmzTargetSWBExternalServiceListPermissionSetProvisioningStatusMutationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.ListPermissionSetProvisioningStatus',
    '/#X-Amz-Target=SWBExternalService.ListPermissionSetProvisioningStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetSWBExternalServiceListPermissionSetProvisioningStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSetProvisioningStatus']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSetProvisioningStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSetProvisioningStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSetProvisioningStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetSWBExternalServiceListPermissionSetProvisioningStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SWBExternalService.ListPermissionSetProvisioningStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSetProvisioningStatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSetProvisioningStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSetProvisioningStatus']['post']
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
    getPostXAmzTargetSWBExternalServiceListPermissionSetProvisioningStatusMutationOptions<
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

export function getPostXAmzTargetSWBExternalServiceListPermissionSetsMutationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.ListPermissionSets',
    '/#X-Amz-Target=SWBExternalService.ListPermissionSets',
    'POST',
  ] as const
}

export function getPostXAmzTargetSWBExternalServiceListPermissionSetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSets']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSWBExternalServiceListPermissionSetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SWBExternalService.ListPermissionSets'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetSWBExternalServiceListPermissionSets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSets']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSets']['post']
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
  const mutationDefaults = getPostXAmzTargetSWBExternalServiceListPermissionSetsMutationOptions<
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

export function getPostXAmzTargetSWBExternalServiceListPermissionSetsProvisionedToAccountMutationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.ListPermissionSetsProvisionedToAccount',
    '/#X-Amz-Target=SWBExternalService.ListPermissionSetsProvisionedToAccount',
    'POST',
  ] as const
}

export function getPostXAmzTargetSWBExternalServiceListPermissionSetsProvisionedToAccountMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSetsProvisionedToAccount']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSetsProvisionedToAccount']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSetsProvisionedToAccount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSetsProvisionedToAccount']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetSWBExternalServiceListPermissionSetsProvisionedToAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SWBExternalService.ListPermissionSetsProvisionedToAccount'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSetsProvisionedToAccount']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSetsProvisionedToAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.ListPermissionSetsProvisionedToAccount']['post']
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
    getPostXAmzTargetSWBExternalServiceListPermissionSetsProvisionedToAccountMutationOptions<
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

export function getPostXAmzTargetSWBExternalServiceListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.ListTagsForResource',
    '/#X-Amz-Target=SWBExternalService.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetSWBExternalServiceListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSWBExternalServiceListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SWBExternalService.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetSWBExternalServiceListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SWBExternalService.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.ListTagsForResource']['post']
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
  const mutationDefaults = getPostXAmzTargetSWBExternalServiceListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetSWBExternalServiceProvisionPermissionSetMutationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.ProvisionPermissionSet',
    '/#X-Amz-Target=SWBExternalService.ProvisionPermissionSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetSWBExternalServiceProvisionPermissionSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.ProvisionPermissionSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.ProvisionPermissionSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ProvisionPermissionSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.ProvisionPermissionSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSWBExternalServiceProvisionPermissionSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SWBExternalService.ProvisionPermissionSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetSWBExternalServiceProvisionPermissionSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.ProvisionPermissionSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SWBExternalService.ProvisionPermissionSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.ProvisionPermissionSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.ProvisionPermissionSet']['post']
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
  const mutationDefaults = getPostXAmzTargetSWBExternalServiceProvisionPermissionSetMutationOptions<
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

export function getPostXAmzTargetSWBExternalServicePutInlinePolicyToPermissionSetMutationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.PutInlinePolicyToPermissionSet',
    '/#X-Amz-Target=SWBExternalService.PutInlinePolicyToPermissionSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetSWBExternalServicePutInlinePolicyToPermissionSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.PutInlinePolicyToPermissionSet']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.PutInlinePolicyToPermissionSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.PutInlinePolicyToPermissionSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.PutInlinePolicyToPermissionSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSWBExternalServicePutInlinePolicyToPermissionSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SWBExternalService.PutInlinePolicyToPermissionSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SWBExternalService.PutInlinePolicyToPermissionSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.PutInlinePolicyToPermissionSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.PutInlinePolicyToPermissionSet']['post']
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
    getPostXAmzTargetSWBExternalServicePutInlinePolicyToPermissionSetMutationOptions<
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

export function getPostXAmzTargetSWBExternalServicePutPermissionsBoundaryToPermissionSetMutationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.PutPermissionsBoundaryToPermissionSet',
    '/#X-Amz-Target=SWBExternalService.PutPermissionsBoundaryToPermissionSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetSWBExternalServicePutPermissionsBoundaryToPermissionSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.PutPermissionsBoundaryToPermissionSet']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.PutPermissionsBoundaryToPermissionSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.PutPermissionsBoundaryToPermissionSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.PutPermissionsBoundaryToPermissionSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetSWBExternalServicePutPermissionsBoundaryToPermissionSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SWBExternalService.PutPermissionsBoundaryToPermissionSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SWBExternalService.PutPermissionsBoundaryToPermissionSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.PutPermissionsBoundaryToPermissionSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.PutPermissionsBoundaryToPermissionSet']['post']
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
    getPostXAmzTargetSWBExternalServicePutPermissionsBoundaryToPermissionSetMutationOptions<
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

export function getPostXAmzTargetSWBExternalServiceTagResourceMutationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.TagResource',
    '/#X-Amz-Target=SWBExternalService.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetSWBExternalServiceTagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SWBExternalService.TagResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.TagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSWBExternalServiceTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SWBExternalService.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetSWBExternalServiceTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.TagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.TagResource']['post']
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
  const mutationDefaults = getPostXAmzTargetSWBExternalServiceTagResourceMutationOptions<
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

export function getPostXAmzTargetSWBExternalServiceUntagResourceMutationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.UntagResource',
    '/#X-Amz-Target=SWBExternalService.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetSWBExternalServiceUntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=SWBExternalService.UntagResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.UntagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSWBExternalServiceUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=SWBExternalService.UntagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetSWBExternalServiceUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.UntagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.UntagResource']['post']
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
  const mutationDefaults = getPostXAmzTargetSWBExternalServiceUntagResourceMutationOptions<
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

export function getPostXAmzTargetSWBExternalServiceUpdateInstanceAccessControlAttributeConfigurationMutationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.UpdateInstanceAccessControlAttributeConfiguration',
    '/#X-Amz-Target=SWBExternalService.UpdateInstanceAccessControlAttributeConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetSWBExternalServiceUpdateInstanceAccessControlAttributeConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=SWBExternalService.UpdateInstanceAccessControlAttributeConfiguration']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=SWBExternalService.UpdateInstanceAccessControlAttributeConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.UpdateInstanceAccessControlAttributeConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.UpdateInstanceAccessControlAttributeConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetSWBExternalServiceUpdateInstanceAccessControlAttributeConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SWBExternalService.UpdateInstanceAccessControlAttributeConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SWBExternalService.UpdateInstanceAccessControlAttributeConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.UpdateInstanceAccessControlAttributeConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.UpdateInstanceAccessControlAttributeConfiguration']['post']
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
    getPostXAmzTargetSWBExternalServiceUpdateInstanceAccessControlAttributeConfigurationMutationOptions<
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

export function getPostXAmzTargetSWBExternalServiceUpdatePermissionSetMutationKey() {
  return [
    '#X-Amz-Target=SWBExternalService.UpdatePermissionSet',
    '/#X-Amz-Target=SWBExternalService.UpdatePermissionSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetSWBExternalServiceUpdatePermissionSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.UpdatePermissionSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.UpdatePermissionSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.UpdatePermissionSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=SWBExternalService.UpdatePermissionSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetSWBExternalServiceUpdatePermissionSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=SWBExternalService.UpdatePermissionSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostXAmzTargetSWBExternalServiceUpdatePermissionSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=SWBExternalService.UpdatePermissionSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=SWBExternalService.UpdatePermissionSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.UpdatePermissionSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=SWBExternalService.UpdatePermissionSet']['post']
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
  const mutationDefaults = getPostXAmzTargetSWBExternalServiceUpdatePermissionSetMutationOptions<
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
