import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostXAmzTargetAWSOrganizationsV20161128AcceptHandshakeKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.AcceptHandshake',
    '/#X-Amz-Target=AWSOrganizationsV20161128.AcceptHandshake',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128AcceptHandshake<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.AcceptHandshake']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.AcceptHandshake']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.AcceptHandshake']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.AcceptHandshake']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSOrganizationsV20161128AcceptHandshakeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.AcceptHandshake']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.AcceptHandshake']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.AcceptHandshake']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.AcceptHandshake']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.AcceptHandshake']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.AcceptHandshake'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128AttachPolicyKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.AttachPolicy',
    '/#X-Amz-Target=AWSOrganizationsV20161128.AttachPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128AttachPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.AttachPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.AttachPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.AttachPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.AttachPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSOrganizationsV20161128AttachPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.AttachPolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.AttachPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.AttachPolicy']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.AttachPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.AttachPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.AttachPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128CancelHandshakeKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.CancelHandshake',
    '/#X-Amz-Target=AWSOrganizationsV20161128.CancelHandshake',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128CancelHandshake<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CancelHandshake']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CancelHandshake']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CancelHandshake']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CancelHandshake']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSOrganizationsV20161128CancelHandshakeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CancelHandshake']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CancelHandshake']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CancelHandshake']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CancelHandshake']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CancelHandshake']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.CancelHandshake'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128CloseAccountKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.CloseAccount',
    '/#X-Amz-Target=AWSOrganizationsV20161128.CloseAccount',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128CloseAccount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CloseAccount']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CloseAccount']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CloseAccount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CloseAccount']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSOrganizationsV20161128CloseAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CloseAccount']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CloseAccount']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CloseAccount']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CloseAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CloseAccount']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.CloseAccount'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128CreateAccountKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.CreateAccount',
    '/#X-Amz-Target=AWSOrganizationsV20161128.CreateAccount',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128CreateAccount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateAccount']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateAccount']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateAccount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateAccount']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSOrganizationsV20161128CreateAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateAccount']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateAccount']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateAccount']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateAccount']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.CreateAccount'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128CreateGovCloudAccountKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.CreateGovCloudAccount',
    '/#X-Amz-Target=AWSOrganizationsV20161128.CreateGovCloudAccount',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128CreateGovCloudAccount<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateGovCloudAccount']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateGovCloudAccount']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateGovCloudAccount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateGovCloudAccount']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSOrganizationsV20161128CreateGovCloudAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateGovCloudAccount']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateGovCloudAccount']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateGovCloudAccount']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateGovCloudAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateGovCloudAccount']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.CreateGovCloudAccount'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128CreateOrganizationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganization',
    '/#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganization',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128CreateOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganization']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganization']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSOrganizationsV20161128CreateOrganizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganization']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganization']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganization']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganization']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganization'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128CreateOrganizationalUnitKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganizationalUnit',
    '/#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganizationalUnit',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128CreateOrganizationalUnit<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganizationalUnit']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganizationalUnit']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganizationalUnit']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganizationalUnit']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSOrganizationsV20161128CreateOrganizationalUnitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganizationalUnit']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganizationalUnit']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganizationalUnit']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganizationalUnit']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganizationalUnit']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.CreateOrganizationalUnit'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128CreatePolicyKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.CreatePolicy',
    '/#X-Amz-Target=AWSOrganizationsV20161128.CreatePolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128CreatePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreatePolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreatePolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreatePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreatePolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSOrganizationsV20161128CreatePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreatePolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreatePolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreatePolicy']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreatePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.CreatePolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.CreatePolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128DeclineHandshakeKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.DeclineHandshake',
    '/#X-Amz-Target=AWSOrganizationsV20161128.DeclineHandshake',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128DeclineHandshake<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeclineHandshake']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeclineHandshake']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeclineHandshake']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeclineHandshake']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSOrganizationsV20161128DeclineHandshakeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeclineHandshake']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeclineHandshake']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeclineHandshake']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeclineHandshake']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeclineHandshake']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.DeclineHandshake'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128DeleteOrganizationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganization',
    '/#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganization',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128DeleteOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganization']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganization']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSOrganizationsV20161128DeleteOrganizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganization']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganization']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganization']['post']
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
            body?: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganization']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganization'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128DeleteOrganizationalUnitKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganizationalUnit',
    '/#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganizationalUnit',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128DeleteOrganizationalUnit<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganizationalUnit']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganizationalUnit']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganizationalUnit']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganizationalUnit']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSOrganizationsV20161128DeleteOrganizationalUnitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganizationalUnit']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganizationalUnit']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganizationalUnit']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganizationalUnit']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganizationalUnit']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.DeleteOrganizationalUnit'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128DeletePolicyKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.DeletePolicy',
    '/#X-Amz-Target=AWSOrganizationsV20161128.DeletePolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128DeletePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeletePolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeletePolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeletePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeletePolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSOrganizationsV20161128DeletePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeletePolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeletePolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeletePolicy']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeletePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeletePolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.DeletePolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128DeleteResourcePolicyKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.DeleteResourcePolicy',
    '/#X-Amz-Target=AWSOrganizationsV20161128.DeleteResourcePolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128DeleteResourcePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteResourcePolicy']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteResourcePolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteResourcePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteResourcePolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSOrganizationsV20161128DeleteResourcePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteResourcePolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteResourcePolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteResourcePolicy']['post']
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
            body?: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteResourcePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeleteResourcePolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.DeleteResourcePolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128DeregisterDelegatedAdministratorKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.DeregisterDelegatedAdministrator',
    '/#X-Amz-Target=AWSOrganizationsV20161128.DeregisterDelegatedAdministrator',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128DeregisterDelegatedAdministrator<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeregisterDelegatedAdministrator']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeregisterDelegatedAdministrator']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeregisterDelegatedAdministrator']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeregisterDelegatedAdministrator']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSOrganizationsV20161128DeregisterDelegatedAdministratorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeregisterDelegatedAdministrator']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeregisterDelegatedAdministrator']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeregisterDelegatedAdministrator']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeregisterDelegatedAdministrator']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DeregisterDelegatedAdministrator']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.DeregisterDelegatedAdministrator'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128DescribeAccountKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.DescribeAccount',
    '/#X-Amz-Target=AWSOrganizationsV20161128.DescribeAccount',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128DescribeAccount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeAccount']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeAccount']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeAccount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeAccount']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSOrganizationsV20161128DescribeAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeAccount']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeAccount']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeAccount']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeAccount']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.DescribeAccount'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128DescribeCreateAccountStatusKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.DescribeCreateAccountStatus',
    '/#X-Amz-Target=AWSOrganizationsV20161128.DescribeCreateAccountStatus',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128DescribeCreateAccountStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeCreateAccountStatus']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeCreateAccountStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeCreateAccountStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeCreateAccountStatus']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSOrganizationsV20161128DescribeCreateAccountStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeCreateAccountStatus']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeCreateAccountStatus']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeCreateAccountStatus']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeCreateAccountStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeCreateAccountStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.DescribeCreateAccountStatus'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128DescribeEffectivePolicyKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.DescribeEffectivePolicy',
    '/#X-Amz-Target=AWSOrganizationsV20161128.DescribeEffectivePolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128DescribeEffectivePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeEffectivePolicy']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeEffectivePolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeEffectivePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeEffectivePolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSOrganizationsV20161128DescribeEffectivePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeEffectivePolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeEffectivePolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeEffectivePolicy']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeEffectivePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeEffectivePolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.DescribeEffectivePolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128DescribeHandshakeKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.DescribeHandshake',
    '/#X-Amz-Target=AWSOrganizationsV20161128.DescribeHandshake',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128DescribeHandshake<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeHandshake']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeHandshake']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeHandshake']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeHandshake']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSOrganizationsV20161128DescribeHandshakeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeHandshake']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeHandshake']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeHandshake']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeHandshake']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeHandshake']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.DescribeHandshake'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128DescribeOrganizationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganization',
    '/#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganization',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128DescribeOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganization']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganization']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSOrganizationsV20161128DescribeOrganizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganization']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganization']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganization']['post']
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
            body?: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganization']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganization'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128DescribeOrganizationalUnitKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganizationalUnit',
    '/#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganizationalUnit',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128DescribeOrganizationalUnit<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganizationalUnit']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganizationalUnit']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganizationalUnit']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganizationalUnit']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSOrganizationsV20161128DescribeOrganizationalUnitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganizationalUnit']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganizationalUnit']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganizationalUnit']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganizationalUnit']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganizationalUnit']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.DescribeOrganizationalUnit'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128DescribePolicyKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.DescribePolicy',
    '/#X-Amz-Target=AWSOrganizationsV20161128.DescribePolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128DescribePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribePolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribePolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribePolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSOrganizationsV20161128DescribePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribePolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribePolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribePolicy']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribePolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.DescribePolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128DescribeResourcePolicyKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.DescribeResourcePolicy',
    '/#X-Amz-Target=AWSOrganizationsV20161128.DescribeResourcePolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128DescribeResourcePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeResourcePolicy']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeResourcePolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeResourcePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeResourcePolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSOrganizationsV20161128DescribeResourcePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeResourcePolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeResourcePolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeResourcePolicy']['post']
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
            body?: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeResourcePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DescribeResourcePolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.DescribeResourcePolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128DetachPolicyKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.DetachPolicy',
    '/#X-Amz-Target=AWSOrganizationsV20161128.DetachPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128DetachPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DetachPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DetachPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DetachPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DetachPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSOrganizationsV20161128DetachPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DetachPolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DetachPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DetachPolicy']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DetachPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DetachPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.DetachPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128DisableAWSServiceAccessKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.DisableAWSServiceAccess',
    '/#X-Amz-Target=AWSOrganizationsV20161128.DisableAWSServiceAccess',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128DisableAWSServiceAccess<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DisableAWSServiceAccess']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DisableAWSServiceAccess']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DisableAWSServiceAccess']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DisableAWSServiceAccess']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSOrganizationsV20161128DisableAWSServiceAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DisableAWSServiceAccess']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DisableAWSServiceAccess']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DisableAWSServiceAccess']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DisableAWSServiceAccess']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DisableAWSServiceAccess']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.DisableAWSServiceAccess'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128DisablePolicyTypeKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.DisablePolicyType',
    '/#X-Amz-Target=AWSOrganizationsV20161128.DisablePolicyType',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128DisablePolicyType<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DisablePolicyType']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DisablePolicyType']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DisablePolicyType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DisablePolicyType']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSOrganizationsV20161128DisablePolicyTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DisablePolicyType']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DisablePolicyType']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DisablePolicyType']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DisablePolicyType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.DisablePolicyType']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.DisablePolicyType'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128EnableAWSServiceAccessKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.EnableAWSServiceAccess',
    '/#X-Amz-Target=AWSOrganizationsV20161128.EnableAWSServiceAccess',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128EnableAWSServiceAccess<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnableAWSServiceAccess']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnableAWSServiceAccess']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnableAWSServiceAccess']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnableAWSServiceAccess']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSOrganizationsV20161128EnableAWSServiceAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnableAWSServiceAccess']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnableAWSServiceAccess']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnableAWSServiceAccess']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnableAWSServiceAccess']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnableAWSServiceAccess']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.EnableAWSServiceAccess'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128EnableAllFeaturesKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.EnableAllFeatures',
    '/#X-Amz-Target=AWSOrganizationsV20161128.EnableAllFeatures',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128EnableAllFeatures<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnableAllFeatures']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnableAllFeatures']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnableAllFeatures']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnableAllFeatures']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSOrganizationsV20161128EnableAllFeaturesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnableAllFeatures']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnableAllFeatures']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnableAllFeatures']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnableAllFeatures']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnableAllFeatures']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.EnableAllFeatures'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128EnablePolicyTypeKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.EnablePolicyType',
    '/#X-Amz-Target=AWSOrganizationsV20161128.EnablePolicyType',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128EnablePolicyType<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnablePolicyType']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnablePolicyType']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnablePolicyType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnablePolicyType']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSOrganizationsV20161128EnablePolicyTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnablePolicyType']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnablePolicyType']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnablePolicyType']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnablePolicyType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.EnablePolicyType']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.EnablePolicyType'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128InviteAccountToOrganizationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.InviteAccountToOrganization',
    '/#X-Amz-Target=AWSOrganizationsV20161128.InviteAccountToOrganization',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128InviteAccountToOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.InviteAccountToOrganization']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.InviteAccountToOrganization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.InviteAccountToOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.InviteAccountToOrganization']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSOrganizationsV20161128InviteAccountToOrganizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.InviteAccountToOrganization']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.InviteAccountToOrganization']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.InviteAccountToOrganization']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.InviteAccountToOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.InviteAccountToOrganization']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.InviteAccountToOrganization'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128LeaveOrganizationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.LeaveOrganization',
    '/#X-Amz-Target=AWSOrganizationsV20161128.LeaveOrganization',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128LeaveOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.LeaveOrganization']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.LeaveOrganization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.LeaveOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.LeaveOrganization']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSOrganizationsV20161128LeaveOrganizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.LeaveOrganization']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.LeaveOrganization']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.LeaveOrganization']['post']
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
            body?: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.LeaveOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.LeaveOrganization']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.LeaveOrganization'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListAWSServiceAccessForOrganizationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.ListAWSServiceAccessForOrganization',
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListAWSServiceAccessForOrganization',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128ListAWSServiceAccessForOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAWSServiceAccessForOrganization']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAWSServiceAccessForOrganization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAWSServiceAccessForOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAWSServiceAccessForOrganization']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSOrganizationsV20161128ListAWSServiceAccessForOrganizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAWSServiceAccessForOrganization']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAWSServiceAccessForOrganization']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAWSServiceAccessForOrganization']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAWSServiceAccessForOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAWSServiceAccessForOrganization']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.ListAWSServiceAccessForOrganization'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListAccountsKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.ListAccounts',
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListAccounts',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128ListAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAccounts']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAccounts']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAccounts']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAccounts']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSOrganizationsV20161128ListAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAccounts']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAccounts']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAccounts']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAccounts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAccounts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.ListAccounts'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListAccountsForParentKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.ListAccountsForParent',
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListAccountsForParent',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128ListAccountsForParent<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAccountsForParent']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAccountsForParent']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAccountsForParent']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAccountsForParent']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSOrganizationsV20161128ListAccountsForParentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAccountsForParent']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAccountsForParent']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAccountsForParent']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAccountsForParent']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListAccountsForParent']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.ListAccountsForParent'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListChildrenKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.ListChildren',
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListChildren',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128ListChildren<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListChildren']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListChildren']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListChildren']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListChildren']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSOrganizationsV20161128ListChildrenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListChildren']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListChildren']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListChildren']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListChildren']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListChildren']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.ListChildren'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListCreateAccountStatusKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.ListCreateAccountStatus',
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListCreateAccountStatus',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128ListCreateAccountStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListCreateAccountStatus']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListCreateAccountStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListCreateAccountStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListCreateAccountStatus']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSOrganizationsV20161128ListCreateAccountStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListCreateAccountStatus']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListCreateAccountStatus']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListCreateAccountStatus']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListCreateAccountStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListCreateAccountStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.ListCreateAccountStatus'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListDelegatedAdministratorsKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedAdministrators',
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedAdministrators',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128ListDelegatedAdministrators<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedAdministrators']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedAdministrators']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedAdministrators']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedAdministrators']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSOrganizationsV20161128ListDelegatedAdministratorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedAdministrators']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedAdministrators']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedAdministrators']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedAdministrators']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedAdministrators']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedAdministrators'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListDelegatedServicesForAccountKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedServicesForAccount',
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedServicesForAccount',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128ListDelegatedServicesForAccount<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedServicesForAccount']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedServicesForAccount']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedServicesForAccount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedServicesForAccount']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSOrganizationsV20161128ListDelegatedServicesForAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedServicesForAccount']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedServicesForAccount']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedServicesForAccount']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedServicesForAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedServicesForAccount']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedServicesForAccount'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListHandshakesForAccountKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForAccount',
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForAccount',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128ListHandshakesForAccount<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForAccount']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForAccount']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForAccount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForAccount']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSOrganizationsV20161128ListHandshakesForAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForAccount']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForAccount']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForAccount']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForAccount']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForAccount'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListHandshakesForOrganizationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForOrganization',
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForOrganization',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128ListHandshakesForOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForOrganization']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForOrganization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForOrganization']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSOrganizationsV20161128ListHandshakesForOrganizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForOrganization']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForOrganization']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForOrganization']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForOrganization']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.ListHandshakesForOrganization'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListOrganizationalUnitsForParentKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.ListOrganizationalUnitsForParent',
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListOrganizationalUnitsForParent',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128ListOrganizationalUnitsForParent<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListOrganizationalUnitsForParent']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListOrganizationalUnitsForParent']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListOrganizationalUnitsForParent']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListOrganizationalUnitsForParent']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSOrganizationsV20161128ListOrganizationalUnitsForParentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListOrganizationalUnitsForParent']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListOrganizationalUnitsForParent']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListOrganizationalUnitsForParent']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListOrganizationalUnitsForParent']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListOrganizationalUnitsForParent']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.ListOrganizationalUnitsForParent'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListParentsKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.ListParents',
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListParents',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128ListParents<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListParents']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListParents']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListParents']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListParents']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSOrganizationsV20161128ListParentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListParents']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListParents']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListParents']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListParents']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListParents']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.ListParents'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListPoliciesKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.ListPolicies',
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListPolicies',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128ListPolicies<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListPolicies']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListPolicies']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListPolicies']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListPolicies']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSOrganizationsV20161128ListPoliciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListPolicies']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListPolicies']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListPolicies']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListPolicies']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListPolicies']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.ListPolicies'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListPoliciesForTargetKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.ListPoliciesForTarget',
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListPoliciesForTarget',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128ListPoliciesForTarget<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListPoliciesForTarget']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListPoliciesForTarget']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListPoliciesForTarget']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListPoliciesForTarget']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSOrganizationsV20161128ListPoliciesForTargetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListPoliciesForTarget']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListPoliciesForTarget']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListPoliciesForTarget']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListPoliciesForTarget']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListPoliciesForTarget']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.ListPoliciesForTarget'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListRootsKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.ListRoots',
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListRoots',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128ListRoots<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListRoots']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListRoots']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListRoots']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListRoots']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSOrganizationsV20161128ListRootsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListRoots']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListRoots']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListRoots']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListRoots']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListRoots']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.ListRoots'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListTagsForResourceKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.ListTagsForResource',
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListTagsForResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSOrganizationsV20161128ListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListTagsForResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListTagsForResource']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.ListTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128ListTargetsForPolicyKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.ListTargetsForPolicy',
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListTargetsForPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128ListTargetsForPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListTargetsForPolicy']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListTargetsForPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListTargetsForPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListTargetsForPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSOrganizationsV20161128ListTargetsForPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListTargetsForPolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListTargetsForPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListTargetsForPolicy']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListTargetsForPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.ListTargetsForPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.ListTargetsForPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128MoveAccountKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.MoveAccount',
    '/#X-Amz-Target=AWSOrganizationsV20161128.MoveAccount',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128MoveAccount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.MoveAccount']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.MoveAccount']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.MoveAccount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.MoveAccount']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSOrganizationsV20161128MoveAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.MoveAccount']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.MoveAccount']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.MoveAccount']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.MoveAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.MoveAccount']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.MoveAccount'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128PutResourcePolicyKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.PutResourcePolicy',
    '/#X-Amz-Target=AWSOrganizationsV20161128.PutResourcePolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128PutResourcePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.PutResourcePolicy']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.PutResourcePolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.PutResourcePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.PutResourcePolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSOrganizationsV20161128PutResourcePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.PutResourcePolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.PutResourcePolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.PutResourcePolicy']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.PutResourcePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.PutResourcePolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.PutResourcePolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128RegisterDelegatedAdministratorKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.RegisterDelegatedAdministrator',
    '/#X-Amz-Target=AWSOrganizationsV20161128.RegisterDelegatedAdministrator',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128RegisterDelegatedAdministrator<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.RegisterDelegatedAdministrator']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.RegisterDelegatedAdministrator']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.RegisterDelegatedAdministrator']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.RegisterDelegatedAdministrator']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSOrganizationsV20161128RegisterDelegatedAdministratorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.RegisterDelegatedAdministrator']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.RegisterDelegatedAdministrator']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.RegisterDelegatedAdministrator']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.RegisterDelegatedAdministrator']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.RegisterDelegatedAdministrator']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.RegisterDelegatedAdministrator'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128RemoveAccountFromOrganizationKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.RemoveAccountFromOrganization',
    '/#X-Amz-Target=AWSOrganizationsV20161128.RemoveAccountFromOrganization',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128RemoveAccountFromOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.RemoveAccountFromOrganization']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.RemoveAccountFromOrganization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.RemoveAccountFromOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.RemoveAccountFromOrganization']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSOrganizationsV20161128RemoveAccountFromOrganizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.RemoveAccountFromOrganization']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.RemoveAccountFromOrganization']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.RemoveAccountFromOrganization']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.RemoveAccountFromOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.RemoveAccountFromOrganization']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.RemoveAccountFromOrganization'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128TagResourceKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.TagResource',
    '/#X-Amz-Target=AWSOrganizationsV20161128.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.TagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.TagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.TagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSOrganizationsV20161128TagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.TagResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.TagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.TagResource']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.TagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128UntagResourceKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.UntagResource',
    '/#X-Amz-Target=AWSOrganizationsV20161128.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UntagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSOrganizationsV20161128UntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UntagResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UntagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UntagResource']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.UntagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128UpdateOrganizationalUnitKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.UpdateOrganizationalUnit',
    '/#X-Amz-Target=AWSOrganizationsV20161128.UpdateOrganizationalUnit',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128UpdateOrganizationalUnit<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UpdateOrganizationalUnit']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UpdateOrganizationalUnit']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UpdateOrganizationalUnit']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UpdateOrganizationalUnit']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSOrganizationsV20161128UpdateOrganizationalUnitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UpdateOrganizationalUnit']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UpdateOrganizationalUnit']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UpdateOrganizationalUnit']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UpdateOrganizationalUnit']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UpdateOrganizationalUnit']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.UpdateOrganizationalUnit'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSOrganizationsV20161128UpdatePolicyKey() {
  return [
    '#X-Amz-Target=AWSOrganizationsV20161128.UpdatePolicy',
    '/#X-Amz-Target=AWSOrganizationsV20161128.UpdatePolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSOrganizationsV20161128UpdatePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UpdatePolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UpdatePolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UpdatePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UpdatePolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSOrganizationsV20161128UpdatePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UpdatePolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UpdatePolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UpdatePolicy']['post']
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
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UpdatePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSOrganizationsV20161128.UpdatePolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSOrganizationsV20161128.UpdatePolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
