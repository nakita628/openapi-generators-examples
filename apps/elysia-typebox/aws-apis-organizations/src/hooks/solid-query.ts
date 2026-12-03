import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetAWSOrganizationsV20161128AcceptHandshakeKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.AcceptHandshake'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128AttachPolicyKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.AttachPolicy'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128CancelHandshakeKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.CancelHandshake'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128CloseAccountKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.CloseAccount'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128CreateAccountKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.CreateAccount'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128CreateGovCloudAccountKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.CreateGovCloudAccount'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128CreateOrganizationKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganization'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128CreateOrganizationalUnitKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganizationalUnit'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128CreatePolicyKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.CreatePolicy'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128DeclineHandshakeKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.DeclineHandshake'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128DeleteOrganizationKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganization'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128DeleteOrganizationalUnitKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganizationalUnit'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128DeletePolicyKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.DeletePolicy'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128DeleteResourcePolicyKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.DeleteResourcePolicy'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128DeregisterDelegatedAdministratorKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.DeregisterDelegatedAdministrator'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128DescribeAccountKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.DescribeAccount'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128DescribeCreateAccountStatusKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.DescribeCreateAccountStatus'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128DescribeEffectivePolicyKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.DescribeEffectivePolicy'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128DescribeHandshakeKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.DescribeHandshake'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128DescribeOrganizationKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganization'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128DescribeOrganizationalUnitKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganizationalUnit'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128DescribePolicyKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.DescribePolicy'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128DescribeResourcePolicyKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.DescribeResourcePolicy'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128DetachPolicyKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.DetachPolicy'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128DisableAWSServiceAccessKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.DisableAWSServiceAccess'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128DisablePolicyTypeKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.DisablePolicyType'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128EnableAWSServiceAccessKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.EnableAWSServiceAccess'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128EnableAllFeaturesKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.EnableAllFeatures'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128EnablePolicyTypeKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.EnablePolicyType'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128InviteAccountToOrganizationKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.InviteAccountToOrganization'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128LeaveOrganizationKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.LeaveOrganization'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128ListAWSServiceAccessForOrganizationKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.ListAWSServiceAccessForOrganization'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128ListAccountsKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.ListAccounts'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128ListAccountsForParentKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.ListAccountsForParent'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128ListChildrenKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.ListChildren'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128ListCreateAccountStatusKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.ListCreateAccountStatus'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128ListDelegatedAdministratorsKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedAdministrators'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128ListDelegatedServicesForAccountKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedServicesForAccount'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128ListHandshakesForAccountKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForAccount'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128ListHandshakesForOrganizationKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForOrganization'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128ListOrganizationalUnitsForParentKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.ListOrganizationalUnitsForParent'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128ListParentsKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.ListParents'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128ListPoliciesKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.ListPolicies'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128ListPoliciesForTargetKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.ListPoliciesForTarget'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128ListRootsKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.ListRoots'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128ListTagsForResourceKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.ListTagsForResource'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128ListTargetsForPolicyKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.ListTargetsForPolicy'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128MoveAccountKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.MoveAccount'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128PutResourcePolicyKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.PutResourcePolicy'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128RegisterDelegatedAdministratorKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.RegisterDelegatedAdministrator'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128RemoveAccountFromOrganizationKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.RemoveAccountFromOrganization'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128TagResourceKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.TagResource'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128UntagResourceKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.UntagResource'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128UpdateOrganizationalUnitKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.UpdateOrganizationalUnit'] as const
}

export function getXAmzTargetAWSOrganizationsV20161128UpdatePolicyKey() {
  return ['#X-Amz-Target=AWSOrganizationsV20161128.UpdatePolicy'] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128AcceptHandshakeMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.AcceptHandshake',
    '/#X-Amz-Target=AWSOrganizationsV20161128.AcceptHandshake',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128AcceptHandshakeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.AcceptHandshake']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.AcceptHandshake']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.AcceptHandshake']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.AcceptHandshake']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128AcceptHandshakeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.AcceptHandshake'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128AcceptHandshake<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.AcceptHandshake']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.AcceptHandshake']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.AcceptHandshake']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.AcceptHandshake']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSOrganizationsV20161128AcceptHandshakeMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128AttachPolicyMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.AttachPolicy',
    '/#X-Amz-Target=AWSOrganizationsV20161128.AttachPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128AttachPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.AttachPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.AttachPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.AttachPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.AttachPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128AttachPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.AttachPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128AttachPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.AttachPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.AttachPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.AttachPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.AttachPolicy']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSOrganizationsV20161128AttachPolicyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128CancelHandshakeMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.CancelHandshake',
    '/#X-Amz-Target=AWSOrganizationsV20161128.CancelHandshake',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128CancelHandshakeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CancelHandshake']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CancelHandshake']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CancelHandshake']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CancelHandshake']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128CancelHandshakeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.CancelHandshake'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128CancelHandshake<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CancelHandshake']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CancelHandshake']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CancelHandshake']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CancelHandshake']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSOrganizationsV20161128CancelHandshakeMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128CloseAccountMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.CloseAccount',
    '/#X-Amz-Target=AWSOrganizationsV20161128.CloseAccount',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128CloseAccountMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CloseAccount']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CloseAccount']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CloseAccount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CloseAccount']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128CloseAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.CloseAccount'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128CloseAccount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CloseAccount']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CloseAccount']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CloseAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CloseAccount']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSOrganizationsV20161128CloseAccountMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128CreateAccountMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.CreateAccount',
    '/#X-Amz-Target=AWSOrganizationsV20161128.CreateAccount',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128CreateAccountMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateAccount']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateAccount']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateAccount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateAccount']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128CreateAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.CreateAccount'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128CreateAccount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateAccount']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateAccount']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateAccount']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSOrganizationsV20161128CreateAccountMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128CreateGovCloudAccountMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.CreateGovCloudAccount',
    '/#X-Amz-Target=AWSOrganizationsV20161128.CreateGovCloudAccount',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128CreateGovCloudAccountMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateGovCloudAccount']['post']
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
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateGovCloudAccount']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateGovCloudAccount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateGovCloudAccount']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128CreateGovCloudAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.CreateGovCloudAccount'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128CreateGovCloudAccount<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateGovCloudAccount']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateGovCloudAccount']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateGovCloudAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateGovCloudAccount']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSOrganizationsV20161128CreateGovCloudAccountMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128CreateOrganizationMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganization',
    '/#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganization',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128CreateOrganizationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganization']['post']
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
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganization']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128CreateOrganizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganization'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128CreateOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganization']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganization']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganization']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSOrganizationsV20161128CreateOrganizationMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128CreateOrganizationalUnitMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganizationalUnit',
    '/#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganizationalUnit',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128CreateOrganizationalUnitMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganizationalUnit']['post']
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
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganizationalUnit']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganizationalUnit']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganizationalUnit']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128CreateOrganizationalUnitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganizationalUnit'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128CreateOrganizationalUnit<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganizationalUnit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganizationalUnit']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganizationalUnit']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganizationalUnit']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSOrganizationsV20161128CreateOrganizationalUnitMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128CreatePolicyMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.CreatePolicy',
    '/#X-Amz-Target=AWSOrganizationsV20161128.CreatePolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128CreatePolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreatePolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreatePolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreatePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreatePolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128CreatePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.CreatePolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128CreatePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreatePolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreatePolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreatePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreatePolicy']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSOrganizationsV20161128CreatePolicyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128DeclineHandshakeMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.DeclineHandshake',
    '/#X-Amz-Target=AWSOrganizationsV20161128.DeclineHandshake',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128DeclineHandshakeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeclineHandshake']['post']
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
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeclineHandshake']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeclineHandshake']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeclineHandshake']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128DeclineHandshakeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.DeclineHandshake'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128DeclineHandshake<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeclineHandshake']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeclineHandshake']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeclineHandshake']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeclineHandshake']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSOrganizationsV20161128DeclineHandshakeMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128DeleteOrganizationMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganization',
    '/#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganization',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128DeleteOrganizationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganization']['post']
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
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganization']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128DeleteOrganizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganization'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128DeleteOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganization']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganization']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganization']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSOrganizationsV20161128DeleteOrganizationMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128DeleteOrganizationalUnitMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganizationalUnit',
    '/#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganizationalUnit',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128DeleteOrganizationalUnitMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganizationalUnit']['post']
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
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganizationalUnit']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganizationalUnit']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganizationalUnit']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128DeleteOrganizationalUnitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganizationalUnit'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128DeleteOrganizationalUnit<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganizationalUnit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganizationalUnit']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganizationalUnit']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganizationalUnit']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSOrganizationsV20161128DeleteOrganizationalUnitMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128DeletePolicyMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.DeletePolicy',
    '/#X-Amz-Target=AWSOrganizationsV20161128.DeletePolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128DeletePolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeletePolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeletePolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeletePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeletePolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128DeletePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.DeletePolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128DeletePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeletePolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeletePolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeletePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeletePolicy']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSOrganizationsV20161128DeletePolicyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128DeleteResourcePolicyMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.DeleteResourcePolicy',
    '/#X-Amz-Target=AWSOrganizationsV20161128.DeleteResourcePolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128DeleteResourcePolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteResourcePolicy']['post']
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
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteResourcePolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteResourcePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteResourcePolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128DeleteResourcePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.DeleteResourcePolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128DeleteResourcePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteResourcePolicy']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteResourcePolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteResourcePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteResourcePolicy']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSOrganizationsV20161128DeleteResourcePolicyMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128DeregisterDelegatedAdministratorMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.DeregisterDelegatedAdministrator',
    '/#X-Amz-Target=AWSOrganizationsV20161128.DeregisterDelegatedAdministrator',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128DeregisterDelegatedAdministratorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeregisterDelegatedAdministrator']['post']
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
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeregisterDelegatedAdministrator']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeregisterDelegatedAdministrator']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeregisterDelegatedAdministrator']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSOrganizationsV20161128DeregisterDelegatedAdministratorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.DeregisterDelegatedAdministrator'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128DeregisterDelegatedAdministrator<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeregisterDelegatedAdministrator']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeregisterDelegatedAdministrator']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeregisterDelegatedAdministrator']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeregisterDelegatedAdministrator']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSOrganizationsV20161128DeregisterDelegatedAdministratorMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128DescribeAccountMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.DescribeAccount',
    '/#X-Amz-Target=AWSOrganizationsV20161128.DescribeAccount',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128DescribeAccountMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeAccount']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeAccount']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeAccount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeAccount']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128DescribeAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.DescribeAccount'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128DescribeAccount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeAccount']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeAccount']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeAccount']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSOrganizationsV20161128DescribeAccountMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128DescribeCreateAccountStatusMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.DescribeCreateAccountStatus',
    '/#X-Amz-Target=AWSOrganizationsV20161128.DescribeCreateAccountStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128DescribeCreateAccountStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeCreateAccountStatus']['post']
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
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeCreateAccountStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeCreateAccountStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeCreateAccountStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128DescribeCreateAccountStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.DescribeCreateAccountStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128DescribeCreateAccountStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeCreateAccountStatus']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeCreateAccountStatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeCreateAccountStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeCreateAccountStatus']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSOrganizationsV20161128DescribeCreateAccountStatusMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128DescribeEffectivePolicyMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.DescribeEffectivePolicy',
    '/#X-Amz-Target=AWSOrganizationsV20161128.DescribeEffectivePolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128DescribeEffectivePolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeEffectivePolicy']['post']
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
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeEffectivePolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeEffectivePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeEffectivePolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128DescribeEffectivePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.DescribeEffectivePolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128DescribeEffectivePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeEffectivePolicy']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeEffectivePolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeEffectivePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeEffectivePolicy']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSOrganizationsV20161128DescribeEffectivePolicyMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128DescribeHandshakeMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.DescribeHandshake',
    '/#X-Amz-Target=AWSOrganizationsV20161128.DescribeHandshake',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128DescribeHandshakeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeHandshake']['post']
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
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeHandshake']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeHandshake']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeHandshake']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128DescribeHandshakeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.DescribeHandshake'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128DescribeHandshake<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeHandshake']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeHandshake']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeHandshake']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeHandshake']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSOrganizationsV20161128DescribeHandshakeMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128DescribeOrganizationMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganization',
    '/#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganization',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128DescribeOrganizationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganization']['post']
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
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganization']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128DescribeOrganizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganization'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128DescribeOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganization']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganization']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganization']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSOrganizationsV20161128DescribeOrganizationMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128DescribeOrganizationalUnitMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganizationalUnit',
    '/#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganizationalUnit',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128DescribeOrganizationalUnitMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganizationalUnit']['post']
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
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganizationalUnit']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganizationalUnit']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganizationalUnit']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128DescribeOrganizationalUnitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganizationalUnit'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128DescribeOrganizationalUnit<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganizationalUnit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganizationalUnit']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganizationalUnit']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganizationalUnit']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSOrganizationsV20161128DescribeOrganizationalUnitMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128DescribePolicyMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.DescribePolicy',
    '/#X-Amz-Target=AWSOrganizationsV20161128.DescribePolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128DescribePolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribePolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribePolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribePolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128DescribePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.DescribePolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128DescribePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribePolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribePolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribePolicy']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSOrganizationsV20161128DescribePolicyMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128DescribeResourcePolicyMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.DescribeResourcePolicy',
    '/#X-Amz-Target=AWSOrganizationsV20161128.DescribeResourcePolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128DescribeResourcePolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeResourcePolicy']['post']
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
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeResourcePolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeResourcePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeResourcePolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128DescribeResourcePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.DescribeResourcePolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128DescribeResourcePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeResourcePolicy']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeResourcePolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeResourcePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeResourcePolicy']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSOrganizationsV20161128DescribeResourcePolicyMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128DetachPolicyMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.DetachPolicy',
    '/#X-Amz-Target=AWSOrganizationsV20161128.DetachPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128DetachPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DetachPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DetachPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DetachPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DetachPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128DetachPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.DetachPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128DetachPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DetachPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DetachPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DetachPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DetachPolicy']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSOrganizationsV20161128DetachPolicyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128DisableAWSServiceAccessMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.DisableAWSServiceAccess',
    '/#X-Amz-Target=AWSOrganizationsV20161128.DisableAWSServiceAccess',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128DisableAWSServiceAccessMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DisableAWSServiceAccess']['post']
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
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DisableAWSServiceAccess']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DisableAWSServiceAccess']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DisableAWSServiceAccess']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128DisableAWSServiceAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.DisableAWSServiceAccess'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128DisableAWSServiceAccess<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DisableAWSServiceAccess']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DisableAWSServiceAccess']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DisableAWSServiceAccess']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DisableAWSServiceAccess']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSOrganizationsV20161128DisableAWSServiceAccessMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128DisablePolicyTypeMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.DisablePolicyType',
    '/#X-Amz-Target=AWSOrganizationsV20161128.DisablePolicyType',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128DisablePolicyTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DisablePolicyType']['post']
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
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DisablePolicyType']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DisablePolicyType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DisablePolicyType']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128DisablePolicyTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.DisablePolicyType'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128DisablePolicyType<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DisablePolicyType']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DisablePolicyType']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DisablePolicyType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DisablePolicyType']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSOrganizationsV20161128DisablePolicyTypeMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128EnableAWSServiceAccessMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.EnableAWSServiceAccess',
    '/#X-Amz-Target=AWSOrganizationsV20161128.EnableAWSServiceAccess',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128EnableAWSServiceAccessMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnableAWSServiceAccess']['post']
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
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnableAWSServiceAccess']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnableAWSServiceAccess']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnableAWSServiceAccess']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128EnableAWSServiceAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.EnableAWSServiceAccess'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128EnableAWSServiceAccess<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnableAWSServiceAccess']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnableAWSServiceAccess']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnableAWSServiceAccess']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnableAWSServiceAccess']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSOrganizationsV20161128EnableAWSServiceAccessMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128EnableAllFeaturesMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.EnableAllFeatures',
    '/#X-Amz-Target=AWSOrganizationsV20161128.EnableAllFeatures',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128EnableAllFeaturesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnableAllFeatures']['post']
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
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnableAllFeatures']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnableAllFeatures']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnableAllFeatures']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128EnableAllFeaturesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.EnableAllFeatures'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128EnableAllFeatures<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnableAllFeatures']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnableAllFeatures']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnableAllFeatures']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnableAllFeatures']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSOrganizationsV20161128EnableAllFeaturesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128EnablePolicyTypeMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.EnablePolicyType',
    '/#X-Amz-Target=AWSOrganizationsV20161128.EnablePolicyType',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128EnablePolicyTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnablePolicyType']['post']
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
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnablePolicyType']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnablePolicyType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnablePolicyType']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128EnablePolicyTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.EnablePolicyType'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128EnablePolicyType<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnablePolicyType']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnablePolicyType']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnablePolicyType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnablePolicyType']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSOrganizationsV20161128EnablePolicyTypeMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128InviteAccountToOrganizationMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.InviteAccountToOrganization',
    '/#X-Amz-Target=AWSOrganizationsV20161128.InviteAccountToOrganization',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128InviteAccountToOrganizationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.InviteAccountToOrganization']['post']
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
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.InviteAccountToOrganization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.InviteAccountToOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.InviteAccountToOrganization']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128InviteAccountToOrganizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.InviteAccountToOrganization'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128InviteAccountToOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.InviteAccountToOrganization']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.InviteAccountToOrganization']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.InviteAccountToOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.InviteAccountToOrganization']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSOrganizationsV20161128InviteAccountToOrganizationMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128LeaveOrganizationMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.LeaveOrganization',
    '/#X-Amz-Target=AWSOrganizationsV20161128.LeaveOrganization',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128LeaveOrganizationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.LeaveOrganization']['post']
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
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.LeaveOrganization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.LeaveOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.LeaveOrganization']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128LeaveOrganizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.LeaveOrganization'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128LeaveOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.LeaveOrganization']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.LeaveOrganization']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.LeaveOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.LeaveOrganization']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSOrganizationsV20161128LeaveOrganizationMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListAWSServiceAccessForOrganizationMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.ListAWSServiceAccessForOrganization',
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListAWSServiceAccessForOrganization',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListAWSServiceAccessForOrganizationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAWSServiceAccessForOrganization']['post']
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
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAWSServiceAccessForOrganization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAWSServiceAccessForOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAWSServiceAccessForOrganization']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSOrganizationsV20161128ListAWSServiceAccessForOrganizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.ListAWSServiceAccessForOrganization'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128ListAWSServiceAccessForOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAWSServiceAccessForOrganization']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAWSServiceAccessForOrganization']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAWSServiceAccessForOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAWSServiceAccessForOrganization']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSOrganizationsV20161128ListAWSServiceAccessForOrganizationMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListAccountsMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.ListAccounts',
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListAccounts',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListAccountsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAccounts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAccounts']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAccounts']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAccounts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128ListAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.ListAccounts'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128ListAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAccounts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAccounts']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAccounts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAccounts']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSOrganizationsV20161128ListAccountsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListAccountsForParentMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.ListAccountsForParent',
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListAccountsForParent',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListAccountsForParentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAccountsForParent']['post']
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
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAccountsForParent']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAccountsForParent']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAccountsForParent']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128ListAccountsForParentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.ListAccountsForParent'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128ListAccountsForParent<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAccountsForParent']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAccountsForParent']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAccountsForParent']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAccountsForParent']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSOrganizationsV20161128ListAccountsForParentMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListChildrenMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.ListChildren',
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListChildren',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListChildrenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListChildren']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListChildren']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListChildren']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListChildren']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128ListChildrenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.ListChildren'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128ListChildren<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListChildren']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListChildren']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListChildren']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListChildren']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSOrganizationsV20161128ListChildrenMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListCreateAccountStatusMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.ListCreateAccountStatus',
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListCreateAccountStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListCreateAccountStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListCreateAccountStatus']['post']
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
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListCreateAccountStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListCreateAccountStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListCreateAccountStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128ListCreateAccountStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.ListCreateAccountStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128ListCreateAccountStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListCreateAccountStatus']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListCreateAccountStatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListCreateAccountStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListCreateAccountStatus']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSOrganizationsV20161128ListCreateAccountStatusMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListDelegatedAdministratorsMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedAdministrators',
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedAdministrators',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListDelegatedAdministratorsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedAdministrators']['post']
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
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedAdministrators']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedAdministrators']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedAdministrators']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128ListDelegatedAdministratorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedAdministrators'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128ListDelegatedAdministrators<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedAdministrators']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedAdministrators']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedAdministrators']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedAdministrators']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSOrganizationsV20161128ListDelegatedAdministratorsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListDelegatedServicesForAccountMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedServicesForAccount',
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedServicesForAccount',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListDelegatedServicesForAccountMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedServicesForAccount']['post']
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
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedServicesForAccount']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedServicesForAccount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedServicesForAccount']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSOrganizationsV20161128ListDelegatedServicesForAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedServicesForAccount'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128ListDelegatedServicesForAccount<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedServicesForAccount']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedServicesForAccount']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedServicesForAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedServicesForAccount']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSOrganizationsV20161128ListDelegatedServicesForAccountMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListHandshakesForAccountMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForAccount',
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForAccount',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListHandshakesForAccountMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForAccount']['post']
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
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForAccount']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForAccount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForAccount']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128ListHandshakesForAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForAccount'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128ListHandshakesForAccount<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForAccount']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForAccount']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForAccount']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSOrganizationsV20161128ListHandshakesForAccountMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListHandshakesForOrganizationMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForOrganization',
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForOrganization',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListHandshakesForOrganizationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForOrganization']['post']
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
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForOrganization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForOrganization']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSOrganizationsV20161128ListHandshakesForOrganizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForOrganization'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128ListHandshakesForOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForOrganization']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForOrganization']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForOrganization']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSOrganizationsV20161128ListHandshakesForOrganizationMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListOrganizationalUnitsForParentMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.ListOrganizationalUnitsForParent',
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListOrganizationalUnitsForParent',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListOrganizationalUnitsForParentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListOrganizationalUnitsForParent']['post']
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
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListOrganizationalUnitsForParent']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListOrganizationalUnitsForParent']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListOrganizationalUnitsForParent']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSOrganizationsV20161128ListOrganizationalUnitsForParentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.ListOrganizationalUnitsForParent'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128ListOrganizationalUnitsForParent<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListOrganizationalUnitsForParent']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListOrganizationalUnitsForParent']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListOrganizationalUnitsForParent']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListOrganizationalUnitsForParent']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSOrganizationsV20161128ListOrganizationalUnitsForParentMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListParentsMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.ListParents',
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListParents',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListParentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListParents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListParents']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListParents']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListParents']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128ListParentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.ListParents'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128ListParents<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListParents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListParents']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListParents']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListParents']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSOrganizationsV20161128ListParentsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListPoliciesMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.ListPolicies',
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListPolicies',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListPoliciesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListPolicies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListPolicies']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListPolicies']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListPolicies']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128ListPoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.ListPolicies'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128ListPolicies<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListPolicies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListPolicies']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListPolicies']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListPolicies']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSOrganizationsV20161128ListPoliciesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListPoliciesForTargetMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.ListPoliciesForTarget',
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListPoliciesForTarget',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListPoliciesForTargetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListPoliciesForTarget']['post']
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
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListPoliciesForTarget']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListPoliciesForTarget']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListPoliciesForTarget']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128ListPoliciesForTargetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.ListPoliciesForTarget'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128ListPoliciesForTarget<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListPoliciesForTarget']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListPoliciesForTarget']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListPoliciesForTarget']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListPoliciesForTarget']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSOrganizationsV20161128ListPoliciesForTargetMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListRootsMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.ListRoots',
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListRoots',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListRootsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListRoots']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListRoots']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListRoots']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListRoots']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128ListRootsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.ListRoots'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128ListRoots<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListRoots']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListRoots']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListRoots']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListRoots']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSOrganizationsV20161128ListRootsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.ListTagsForResource',
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListTagsForResource']['post']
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
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128ListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListTagsForResource']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListTagsForResource']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSOrganizationsV20161128ListTagsForResourceMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListTargetsForPolicyMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.ListTargetsForPolicy',
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListTargetsForPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListTargetsForPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListTargetsForPolicy']['post']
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
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListTargetsForPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListTargetsForPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListTargetsForPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128ListTargetsForPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.ListTargetsForPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128ListTargetsForPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListTargetsForPolicy']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListTargetsForPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListTargetsForPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListTargetsForPolicy']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSOrganizationsV20161128ListTargetsForPolicyMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128MoveAccountMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.MoveAccount',
    '/#X-Amz-Target=AWSOrganizationsV20161128.MoveAccount',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128MoveAccountMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.MoveAccount']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.MoveAccount']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.MoveAccount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.MoveAccount']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128MoveAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.MoveAccount'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128MoveAccount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.MoveAccount']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.MoveAccount']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.MoveAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.MoveAccount']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSOrganizationsV20161128MoveAccountMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128PutResourcePolicyMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.PutResourcePolicy',
    '/#X-Amz-Target=AWSOrganizationsV20161128.PutResourcePolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128PutResourcePolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.PutResourcePolicy']['post']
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
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.PutResourcePolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.PutResourcePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.PutResourcePolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128PutResourcePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.PutResourcePolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128PutResourcePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.PutResourcePolicy']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.PutResourcePolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.PutResourcePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.PutResourcePolicy']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSOrganizationsV20161128PutResourcePolicyMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128RegisterDelegatedAdministratorMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.RegisterDelegatedAdministrator',
    '/#X-Amz-Target=AWSOrganizationsV20161128.RegisterDelegatedAdministrator',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128RegisterDelegatedAdministratorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.RegisterDelegatedAdministrator']['post']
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
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.RegisterDelegatedAdministrator']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.RegisterDelegatedAdministrator']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.RegisterDelegatedAdministrator']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSOrganizationsV20161128RegisterDelegatedAdministratorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.RegisterDelegatedAdministrator'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128RegisterDelegatedAdministrator<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.RegisterDelegatedAdministrator']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.RegisterDelegatedAdministrator']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.RegisterDelegatedAdministrator']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.RegisterDelegatedAdministrator']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSOrganizationsV20161128RegisterDelegatedAdministratorMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128RemoveAccountFromOrganizationMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.RemoveAccountFromOrganization',
    '/#X-Amz-Target=AWSOrganizationsV20161128.RemoveAccountFromOrganization',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128RemoveAccountFromOrganizationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.RemoveAccountFromOrganization']['post']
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
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.RemoveAccountFromOrganization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.RemoveAccountFromOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.RemoveAccountFromOrganization']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSOrganizationsV20161128RemoveAccountFromOrganizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.RemoveAccountFromOrganization'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128RemoveAccountFromOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.RemoveAccountFromOrganization']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.RemoveAccountFromOrganization']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.RemoveAccountFromOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.RemoveAccountFromOrganization']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSOrganizationsV20161128RemoveAccountFromOrganizationMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128TagResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.TagResource',
    '/#X-Amz-Target=AWSOrganizationsV20161128.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128TagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.TagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.TagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128TagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.TagResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.TagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.TagResource']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSOrganizationsV20161128TagResourceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128UntagResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.UntagResource',
    '/#X-Amz-Target=AWSOrganizationsV20161128.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128UntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UntagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128UntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.UntagResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UntagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UntagResource']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSOrganizationsV20161128UntagResourceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128UpdateOrganizationalUnitMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.UpdateOrganizationalUnit',
    '/#X-Amz-Target=AWSOrganizationsV20161128.UpdateOrganizationalUnit',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128UpdateOrganizationalUnitMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UpdateOrganizationalUnit']['post']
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
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UpdateOrganizationalUnit']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UpdateOrganizationalUnit']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UpdateOrganizationalUnit']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128UpdateOrganizationalUnitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.UpdateOrganizationalUnit'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128UpdateOrganizationalUnit<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UpdateOrganizationalUnit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UpdateOrganizationalUnit']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UpdateOrganizationalUnit']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UpdateOrganizationalUnit']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetAWSOrganizationsV20161128UpdateOrganizationalUnitMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetAWSOrganizationsV20161128UpdatePolicyMutationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.UpdatePolicy',
    '/#X-Amz-Target=AWSOrganizationsV20161128.UpdatePolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSOrganizationsV20161128UpdatePolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UpdatePolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UpdatePolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UpdatePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UpdatePolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSOrganizationsV20161128UpdatePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSOrganizationsV20161128.UpdatePolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSOrganizationsV20161128UpdatePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UpdatePolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UpdatePolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UpdatePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UpdatePolicy']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetAWSOrganizationsV20161128UpdatePolicyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
