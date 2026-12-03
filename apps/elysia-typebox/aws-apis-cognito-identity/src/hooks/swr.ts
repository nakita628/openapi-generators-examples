import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetAWSCognitoIdentityServiceCreateIdentityPoolKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityService.CreateIdentityPool'] as const
}

export function getXAmzTargetAWSCognitoIdentityServiceDeleteIdentitiesKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentities'] as const
}

export function getXAmzTargetAWSCognitoIdentityServiceDeleteIdentityPoolKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentityPool'] as const
}

export function getXAmzTargetAWSCognitoIdentityServiceDescribeIdentityKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentity'] as const
}

export function getXAmzTargetAWSCognitoIdentityServiceDescribeIdentityPoolKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentityPool'] as const
}

export function getXAmzTargetAWSCognitoIdentityServiceGetCredentialsForIdentityKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityService.GetCredentialsForIdentity'] as const
}

export function getXAmzTargetAWSCognitoIdentityServiceGetIdKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityService.GetId'] as const
}

export function getXAmzTargetAWSCognitoIdentityServiceGetIdentityPoolRolesKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityService.GetIdentityPoolRoles'] as const
}

export function getXAmzTargetAWSCognitoIdentityServiceGetOpenIdTokenKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdToken'] as const
}

export function getXAmzTargetAWSCognitoIdentityServiceGetOpenIdTokenForDeveloperIdentityKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdTokenForDeveloperIdentity'] as const
}

export function getXAmzTargetAWSCognitoIdentityServiceGetPrincipalTagAttributeMapKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityService.GetPrincipalTagAttributeMap'] as const
}

export function getXAmzTargetAWSCognitoIdentityServiceListIdentitiesKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityService.ListIdentities'] as const
}

export function getXAmzTargetAWSCognitoIdentityServiceListIdentityPoolsKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityService.ListIdentityPools'] as const
}

export function getXAmzTargetAWSCognitoIdentityServiceListTagsForResourceKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityService.ListTagsForResource'] as const
}

export function getXAmzTargetAWSCognitoIdentityServiceLookupDeveloperIdentityKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityService.LookupDeveloperIdentity'] as const
}

export function getXAmzTargetAWSCognitoIdentityServiceMergeDeveloperIdentitiesKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityService.MergeDeveloperIdentities'] as const
}

export function getXAmzTargetAWSCognitoIdentityServiceSetIdentityPoolRolesKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityService.SetIdentityPoolRoles'] as const
}

export function getXAmzTargetAWSCognitoIdentityServiceSetPrincipalTagAttributeMapKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityService.SetPrincipalTagAttributeMap'] as const
}

export function getXAmzTargetAWSCognitoIdentityServiceTagResourceKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityService.TagResource'] as const
}

export function getXAmzTargetAWSCognitoIdentityServiceUnlinkDeveloperIdentityKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityService.UnlinkDeveloperIdentity'] as const
}

export function getXAmzTargetAWSCognitoIdentityServiceUnlinkIdentityKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityService.UnlinkIdentity'] as const
}

export function getXAmzTargetAWSCognitoIdentityServiceUntagResourceKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityService.UntagResource'] as const
}

export function getXAmzTargetAWSCognitoIdentityServiceUpdateIdentityPoolKey() {
  return ['#X-Amz-Target=AWSCognitoIdentityService.UpdateIdentityPool'] as const
}

export function getPostXAmzTargetAWSCognitoIdentityServiceCreateIdentityPoolKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.CreateIdentityPool',
    '/#X-Amz-Target=AWSCognitoIdentityService.CreateIdentityPool',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityServiceCreateIdentityPool<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.CreateIdentityPool']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.CreateIdentityPool']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.CreateIdentityPool']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.CreateIdentityPool']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityServiceCreateIdentityPoolKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.CreateIdentityPool']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.CreateIdentityPool']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.CreateIdentityPool']['post']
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
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.CreateIdentityPool']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.CreateIdentityPool']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityService.CreateIdentityPool'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityServiceDeleteIdentitiesKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentities',
    '/#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentities',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityServiceDeleteIdentities<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentities']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentities']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentities']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentities']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityServiceDeleteIdentitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentities']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentities']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentities']['post']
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
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentities']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentities']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentities'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityServiceDeleteIdentityPoolKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentityPool',
    '/#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentityPool',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityServiceDeleteIdentityPool<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentityPool']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentityPool']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentityPool']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentityPool']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityServiceDeleteIdentityPoolKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentityPool']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentityPool']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentityPool']['post']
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
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentityPool']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentityPool']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentityPool'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityServiceDescribeIdentityKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentity',
    '/#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentity',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityServiceDescribeIdentity<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentity']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentity']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentity']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentity']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityServiceDescribeIdentityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentity']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentity']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentity']['post']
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
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentity']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentity']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentity'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityServiceDescribeIdentityPoolKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentityPool',
    '/#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentityPool',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityServiceDescribeIdentityPool<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentityPool']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentityPool']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentityPool']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentityPool']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityServiceDescribeIdentityPoolKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentityPool']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentityPool']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentityPool']['post']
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
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentityPool']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentityPool']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentityPool'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityServiceGetCredentialsForIdentityKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.GetCredentialsForIdentity',
    '/#X-Amz-Target=AWSCognitoIdentityService.GetCredentialsForIdentity',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityServiceGetCredentialsForIdentity<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetCredentialsForIdentity']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetCredentialsForIdentity']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetCredentialsForIdentity']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetCredentialsForIdentity']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityServiceGetCredentialsForIdentityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetCredentialsForIdentity']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetCredentialsForIdentity']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetCredentialsForIdentity']['post']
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
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetCredentialsForIdentity']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetCredentialsForIdentity']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityService.GetCredentialsForIdentity'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityServiceGetIdKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.GetId',
    '/#X-Amz-Target=AWSCognitoIdentityService.GetId',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityServiceGetId<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetId']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetId']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetId']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetId']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityServiceGetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetId']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetId']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetId']['post']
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
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetId']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetId']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSCognitoIdentityService.GetId'].post(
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

export function getPostXAmzTargetAWSCognitoIdentityServiceGetIdentityPoolRolesKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.GetIdentityPoolRoles',
    '/#X-Amz-Target=AWSCognitoIdentityService.GetIdentityPoolRoles',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityServiceGetIdentityPoolRoles<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetIdentityPoolRoles']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetIdentityPoolRoles']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetIdentityPoolRoles']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetIdentityPoolRoles']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityServiceGetIdentityPoolRolesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetIdentityPoolRoles']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetIdentityPoolRoles']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetIdentityPoolRoles']['post']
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
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetIdentityPoolRoles']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetIdentityPoolRoles']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityService.GetIdentityPoolRoles'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityServiceGetOpenIdTokenKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdToken',
    '/#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdToken',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityServiceGetOpenIdToken<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdToken']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdToken']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdToken']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdToken']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityServiceGetOpenIdTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdToken']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdToken']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdToken']['post']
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
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdToken']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdToken']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdToken'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityServiceGetOpenIdTokenForDeveloperIdentityKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdTokenForDeveloperIdentity',
    '/#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdTokenForDeveloperIdentity',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityServiceGetOpenIdTokenForDeveloperIdentity<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdTokenForDeveloperIdentity']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdTokenForDeveloperIdentity']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdTokenForDeveloperIdentity']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdTokenForDeveloperIdentity']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityServiceGetOpenIdTokenForDeveloperIdentityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdTokenForDeveloperIdentity']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdTokenForDeveloperIdentity']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdTokenForDeveloperIdentity']['post']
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
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdTokenForDeveloperIdentity']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdTokenForDeveloperIdentity']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdTokenForDeveloperIdentity'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityServiceGetPrincipalTagAttributeMapKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.GetPrincipalTagAttributeMap',
    '/#X-Amz-Target=AWSCognitoIdentityService.GetPrincipalTagAttributeMap',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityServiceGetPrincipalTagAttributeMap<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetPrincipalTagAttributeMap']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetPrincipalTagAttributeMap']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetPrincipalTagAttributeMap']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetPrincipalTagAttributeMap']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityServiceGetPrincipalTagAttributeMapKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetPrincipalTagAttributeMap']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetPrincipalTagAttributeMap']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetPrincipalTagAttributeMap']['post']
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
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetPrincipalTagAttributeMap']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetPrincipalTagAttributeMap']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityService.GetPrincipalTagAttributeMap'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityServiceListIdentitiesKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.ListIdentities',
    '/#X-Amz-Target=AWSCognitoIdentityService.ListIdentities',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityServiceListIdentities<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListIdentities']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListIdentities']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListIdentities']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListIdentities']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityServiceListIdentitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListIdentities']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListIdentities']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListIdentities']['post']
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
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListIdentities']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListIdentities']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityService.ListIdentities'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityServiceListIdentityPoolsKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.ListIdentityPools',
    '/#X-Amz-Target=AWSCognitoIdentityService.ListIdentityPools',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityServiceListIdentityPools<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListIdentityPools']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListIdentityPools']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListIdentityPools']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListIdentityPools']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityServiceListIdentityPoolsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListIdentityPools']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListIdentityPools']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListIdentityPools']['post']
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
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListIdentityPools']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListIdentityPools']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityService.ListIdentityPools'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityServiceListTagsForResourceKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.ListTagsForResource',
    '/#X-Amz-Target=AWSCognitoIdentityService.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityServiceListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListTagsForResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityServiceListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListTagsForResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListTagsForResource']['post']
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
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityService.ListTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityServiceLookupDeveloperIdentityKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.LookupDeveloperIdentity',
    '/#X-Amz-Target=AWSCognitoIdentityService.LookupDeveloperIdentity',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityServiceLookupDeveloperIdentity<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.LookupDeveloperIdentity']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.LookupDeveloperIdentity']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.LookupDeveloperIdentity']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.LookupDeveloperIdentity']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityServiceLookupDeveloperIdentityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.LookupDeveloperIdentity']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.LookupDeveloperIdentity']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.LookupDeveloperIdentity']['post']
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
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.LookupDeveloperIdentity']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.LookupDeveloperIdentity']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityService.LookupDeveloperIdentity'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityServiceMergeDeveloperIdentitiesKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.MergeDeveloperIdentities',
    '/#X-Amz-Target=AWSCognitoIdentityService.MergeDeveloperIdentities',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityServiceMergeDeveloperIdentities<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.MergeDeveloperIdentities']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.MergeDeveloperIdentities']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.MergeDeveloperIdentities']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.MergeDeveloperIdentities']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityServiceMergeDeveloperIdentitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.MergeDeveloperIdentities']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.MergeDeveloperIdentities']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.MergeDeveloperIdentities']['post']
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
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.MergeDeveloperIdentities']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.MergeDeveloperIdentities']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityService.MergeDeveloperIdentities'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityServiceSetIdentityPoolRolesKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.SetIdentityPoolRoles',
    '/#X-Amz-Target=AWSCognitoIdentityService.SetIdentityPoolRoles',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityServiceSetIdentityPoolRoles<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.SetIdentityPoolRoles']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.SetIdentityPoolRoles']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.SetIdentityPoolRoles']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.SetIdentityPoolRoles']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityServiceSetIdentityPoolRolesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.SetIdentityPoolRoles']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.SetIdentityPoolRoles']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.SetIdentityPoolRoles']['post']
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
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.SetIdentityPoolRoles']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.SetIdentityPoolRoles']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityService.SetIdentityPoolRoles'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityServiceSetPrincipalTagAttributeMapKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.SetPrincipalTagAttributeMap',
    '/#X-Amz-Target=AWSCognitoIdentityService.SetPrincipalTagAttributeMap',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityServiceSetPrincipalTagAttributeMap<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.SetPrincipalTagAttributeMap']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.SetPrincipalTagAttributeMap']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.SetPrincipalTagAttributeMap']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.SetPrincipalTagAttributeMap']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSCognitoIdentityServiceSetPrincipalTagAttributeMapKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.SetPrincipalTagAttributeMap']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.SetPrincipalTagAttributeMap']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.SetPrincipalTagAttributeMap']['post']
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
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.SetPrincipalTagAttributeMap']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.SetPrincipalTagAttributeMap']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityService.SetPrincipalTagAttributeMap'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityServiceTagResourceKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.TagResource',
    '/#X-Amz-Target=AWSCognitoIdentityService.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityServiceTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSCognitoIdentityService.TagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSCognitoIdentityService.TagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.TagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityServiceTagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSCognitoIdentityService.TagResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.TagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.TagResource']['post']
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
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityService.TagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityServiceUnlinkDeveloperIdentityKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.UnlinkDeveloperIdentity',
    '/#X-Amz-Target=AWSCognitoIdentityService.UnlinkDeveloperIdentity',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityServiceUnlinkDeveloperIdentity<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UnlinkDeveloperIdentity']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UnlinkDeveloperIdentity']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UnlinkDeveloperIdentity']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UnlinkDeveloperIdentity']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityServiceUnlinkDeveloperIdentityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UnlinkDeveloperIdentity']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UnlinkDeveloperIdentity']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UnlinkDeveloperIdentity']['post']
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
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UnlinkDeveloperIdentity']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UnlinkDeveloperIdentity']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityService.UnlinkDeveloperIdentity'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityServiceUnlinkIdentityKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.UnlinkIdentity',
    '/#X-Amz-Target=AWSCognitoIdentityService.UnlinkIdentity',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityServiceUnlinkIdentity<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UnlinkIdentity']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UnlinkIdentity']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UnlinkIdentity']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UnlinkIdentity']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityServiceUnlinkIdentityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UnlinkIdentity']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UnlinkIdentity']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UnlinkIdentity']['post']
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
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UnlinkIdentity']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UnlinkIdentity']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityService.UnlinkIdentity'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityServiceUntagResourceKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.UntagResource',
    '/#X-Amz-Target=AWSCognitoIdentityService.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityServiceUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UntagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityServiceUntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UntagResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UntagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UntagResource']['post']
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
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityService.UntagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSCognitoIdentityServiceUpdateIdentityPoolKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.UpdateIdentityPool',
    '/#X-Amz-Target=AWSCognitoIdentityService.UpdateIdentityPool',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSCognitoIdentityServiceUpdateIdentityPool<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UpdateIdentityPool']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UpdateIdentityPool']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UpdateIdentityPool']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UpdateIdentityPool']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSCognitoIdentityServiceUpdateIdentityPoolKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UpdateIdentityPool']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UpdateIdentityPool']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UpdateIdentityPool']['post']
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
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UpdateIdentityPool']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UpdateIdentityPool']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSCognitoIdentityService.UpdateIdentityPool'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
