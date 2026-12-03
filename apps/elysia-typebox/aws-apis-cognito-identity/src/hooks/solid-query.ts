import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostXAmzTargetAWSCognitoIdentityServiceCreateIdentityPoolMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.CreateIdentityPool',
    '/#X-Amz-Target=AWSCognitoIdentityService.CreateIdentityPool',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityServiceCreateIdentityPoolMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.CreateIdentityPool']['post']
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
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.CreateIdentityPool']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.CreateIdentityPool']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.CreateIdentityPool']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityServiceCreateIdentityPoolMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityService.CreateIdentityPool'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityServiceCreateIdentityPool<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.CreateIdentityPool']['post']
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
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.CreateIdentityPool']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.CreateIdentityPool']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.CreateIdentityPool']['post']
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
      getPostXAmzTargetAWSCognitoIdentityServiceCreateIdentityPoolMutationOptions<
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

export function getPostXAmzTargetAWSCognitoIdentityServiceDeleteIdentitiesMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentities',
    '/#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentities',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityServiceDeleteIdentitiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentities']['post']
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
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentities']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentities']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentities']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityServiceDeleteIdentitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentities'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityServiceDeleteIdentities<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentities']['post']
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
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentities']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentities']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentities']['post']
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
      getPostXAmzTargetAWSCognitoIdentityServiceDeleteIdentitiesMutationOptions<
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

export function getPostXAmzTargetAWSCognitoIdentityServiceDeleteIdentityPoolMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentityPool',
    '/#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentityPool',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityServiceDeleteIdentityPoolMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentityPool']['post']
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
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentityPool']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentityPool']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentityPool']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityServiceDeleteIdentityPoolMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentityPool'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityServiceDeleteIdentityPool<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentityPool']['post']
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
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentityPool']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentityPool']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DeleteIdentityPool']['post']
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
      getPostXAmzTargetAWSCognitoIdentityServiceDeleteIdentityPoolMutationOptions<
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

export function getPostXAmzTargetAWSCognitoIdentityServiceDescribeIdentityMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentity',
    '/#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentity',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityServiceDescribeIdentityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentity']['post']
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
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentity']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentity']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentity']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityServiceDescribeIdentityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentity'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityServiceDescribeIdentity<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentity']['post']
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
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentity']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentity']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentity']['post']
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
      getPostXAmzTargetAWSCognitoIdentityServiceDescribeIdentityMutationOptions<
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

export function getPostXAmzTargetAWSCognitoIdentityServiceDescribeIdentityPoolMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentityPool',
    '/#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentityPool',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityServiceDescribeIdentityPoolMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentityPool']['post']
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
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentityPool']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentityPool']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentityPool']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityServiceDescribeIdentityPoolMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentityPool'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityServiceDescribeIdentityPool<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentityPool']['post']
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
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentityPool']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentityPool']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.DescribeIdentityPool']['post']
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
      getPostXAmzTargetAWSCognitoIdentityServiceDescribeIdentityPoolMutationOptions<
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

export function getPostXAmzTargetAWSCognitoIdentityServiceGetCredentialsForIdentityMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.GetCredentialsForIdentity',
    '/#X-Amz-Target=AWSCognitoIdentityService.GetCredentialsForIdentity',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityServiceGetCredentialsForIdentityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetCredentialsForIdentity']['post']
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
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetCredentialsForIdentity']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetCredentialsForIdentity']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetCredentialsForIdentity']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityServiceGetCredentialsForIdentityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityService.GetCredentialsForIdentity'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityServiceGetCredentialsForIdentity<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetCredentialsForIdentity']['post']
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
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetCredentialsForIdentity']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetCredentialsForIdentity']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetCredentialsForIdentity']['post']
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
      getPostXAmzTargetAWSCognitoIdentityServiceGetCredentialsForIdentityMutationOptions<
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

export function getPostXAmzTargetAWSCognitoIdentityServiceGetIdMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.GetId',
    '/#X-Amz-Target=AWSCognitoIdentityService.GetId',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityServiceGetIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetId']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetId']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetId']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetId']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityServiceGetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSCognitoIdentityService.GetId'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityServiceGetId<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetId']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetId']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetId']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetId']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSCognitoIdentityServiceGetIdMutationOptions<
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

export function getPostXAmzTargetAWSCognitoIdentityServiceGetIdentityPoolRolesMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.GetIdentityPoolRoles',
    '/#X-Amz-Target=AWSCognitoIdentityService.GetIdentityPoolRoles',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityServiceGetIdentityPoolRolesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetIdentityPoolRoles']['post']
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
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetIdentityPoolRoles']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetIdentityPoolRoles']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetIdentityPoolRoles']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityServiceGetIdentityPoolRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityService.GetIdentityPoolRoles'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityServiceGetIdentityPoolRoles<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetIdentityPoolRoles']['post']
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
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetIdentityPoolRoles']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetIdentityPoolRoles']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetIdentityPoolRoles']['post']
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
      getPostXAmzTargetAWSCognitoIdentityServiceGetIdentityPoolRolesMutationOptions<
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

export function getPostXAmzTargetAWSCognitoIdentityServiceGetOpenIdTokenMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdToken',
    '/#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdToken',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityServiceGetOpenIdTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdToken']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdToken']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdToken']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdToken']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityServiceGetOpenIdTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdToken'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityServiceGetOpenIdToken<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdToken']['post']>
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
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdToken']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdToken']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdToken']['post']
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
      getPostXAmzTargetAWSCognitoIdentityServiceGetOpenIdTokenMutationOptions<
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

export function getPostXAmzTargetAWSCognitoIdentityServiceGetOpenIdTokenForDeveloperIdentityMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdTokenForDeveloperIdentity',
    '/#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdTokenForDeveloperIdentity',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityServiceGetOpenIdTokenForDeveloperIdentityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdTokenForDeveloperIdentity']['post']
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
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdTokenForDeveloperIdentity']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdTokenForDeveloperIdentity']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdTokenForDeveloperIdentity']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetAWSCognitoIdentityServiceGetOpenIdTokenForDeveloperIdentityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdTokenForDeveloperIdentity'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityServiceGetOpenIdTokenForDeveloperIdentity<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdTokenForDeveloperIdentity']['post']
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
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdTokenForDeveloperIdentity']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdTokenForDeveloperIdentity']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetOpenIdTokenForDeveloperIdentity']['post']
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
      getPostXAmzTargetAWSCognitoIdentityServiceGetOpenIdTokenForDeveloperIdentityMutationOptions<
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

export function getPostXAmzTargetAWSCognitoIdentityServiceGetPrincipalTagAttributeMapMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.GetPrincipalTagAttributeMap',
    '/#X-Amz-Target=AWSCognitoIdentityService.GetPrincipalTagAttributeMap',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityServiceGetPrincipalTagAttributeMapMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetPrincipalTagAttributeMap']['post']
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
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetPrincipalTagAttributeMap']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetPrincipalTagAttributeMap']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetPrincipalTagAttributeMap']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityServiceGetPrincipalTagAttributeMapMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityService.GetPrincipalTagAttributeMap'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityServiceGetPrincipalTagAttributeMap<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetPrincipalTagAttributeMap']['post']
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
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetPrincipalTagAttributeMap']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetPrincipalTagAttributeMap']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.GetPrincipalTagAttributeMap']['post']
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
      getPostXAmzTargetAWSCognitoIdentityServiceGetPrincipalTagAttributeMapMutationOptions<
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

export function getPostXAmzTargetAWSCognitoIdentityServiceListIdentitiesMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.ListIdentities',
    '/#X-Amz-Target=AWSCognitoIdentityService.ListIdentities',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityServiceListIdentitiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListIdentities']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListIdentities']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListIdentities']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListIdentities']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityServiceListIdentitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityService.ListIdentities'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityServiceListIdentities<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListIdentities']['post']>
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
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListIdentities']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListIdentities']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListIdentities']['post']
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
      getPostXAmzTargetAWSCognitoIdentityServiceListIdentitiesMutationOptions<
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

export function getPostXAmzTargetAWSCognitoIdentityServiceListIdentityPoolsMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.ListIdentityPools',
    '/#X-Amz-Target=AWSCognitoIdentityService.ListIdentityPools',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityServiceListIdentityPoolsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListIdentityPools']['post']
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
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListIdentityPools']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListIdentityPools']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListIdentityPools']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityServiceListIdentityPoolsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityService.ListIdentityPools'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityServiceListIdentityPools<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListIdentityPools']['post']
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
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListIdentityPools']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListIdentityPools']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListIdentityPools']['post']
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
      getPostXAmzTargetAWSCognitoIdentityServiceListIdentityPoolsMutationOptions<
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

export function getPostXAmzTargetAWSCognitoIdentityServiceListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.ListTagsForResource',
    '/#X-Amz-Target=AWSCognitoIdentityService.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityServiceListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListTagsForResource']['post']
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
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityServiceListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityService.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityServiceListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListTagsForResource']['post']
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
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.ListTagsForResource']['post']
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
      getPostXAmzTargetAWSCognitoIdentityServiceListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetAWSCognitoIdentityServiceLookupDeveloperIdentityMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.LookupDeveloperIdentity',
    '/#X-Amz-Target=AWSCognitoIdentityService.LookupDeveloperIdentity',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityServiceLookupDeveloperIdentityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.LookupDeveloperIdentity']['post']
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
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.LookupDeveloperIdentity']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.LookupDeveloperIdentity']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.LookupDeveloperIdentity']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityServiceLookupDeveloperIdentityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityService.LookupDeveloperIdentity'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityServiceLookupDeveloperIdentity<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.LookupDeveloperIdentity']['post']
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
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.LookupDeveloperIdentity']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.LookupDeveloperIdentity']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.LookupDeveloperIdentity']['post']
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
      getPostXAmzTargetAWSCognitoIdentityServiceLookupDeveloperIdentityMutationOptions<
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

export function getPostXAmzTargetAWSCognitoIdentityServiceMergeDeveloperIdentitiesMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.MergeDeveloperIdentities',
    '/#X-Amz-Target=AWSCognitoIdentityService.MergeDeveloperIdentities',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityServiceMergeDeveloperIdentitiesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.MergeDeveloperIdentities']['post']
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
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.MergeDeveloperIdentities']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.MergeDeveloperIdentities']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.MergeDeveloperIdentities']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityServiceMergeDeveloperIdentitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityService.MergeDeveloperIdentities'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityServiceMergeDeveloperIdentities<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.MergeDeveloperIdentities']['post']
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
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.MergeDeveloperIdentities']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.MergeDeveloperIdentities']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.MergeDeveloperIdentities']['post']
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
      getPostXAmzTargetAWSCognitoIdentityServiceMergeDeveloperIdentitiesMutationOptions<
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

export function getPostXAmzTargetAWSCognitoIdentityServiceSetIdentityPoolRolesMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.SetIdentityPoolRoles',
    '/#X-Amz-Target=AWSCognitoIdentityService.SetIdentityPoolRoles',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityServiceSetIdentityPoolRolesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.SetIdentityPoolRoles']['post']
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
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.SetIdentityPoolRoles']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.SetIdentityPoolRoles']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.SetIdentityPoolRoles']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityServiceSetIdentityPoolRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityService.SetIdentityPoolRoles'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityServiceSetIdentityPoolRoles<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.SetIdentityPoolRoles']['post']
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
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.SetIdentityPoolRoles']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.SetIdentityPoolRoles']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.SetIdentityPoolRoles']['post']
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
      getPostXAmzTargetAWSCognitoIdentityServiceSetIdentityPoolRolesMutationOptions<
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

export function getPostXAmzTargetAWSCognitoIdentityServiceSetPrincipalTagAttributeMapMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.SetPrincipalTagAttributeMap',
    '/#X-Amz-Target=AWSCognitoIdentityService.SetPrincipalTagAttributeMap',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityServiceSetPrincipalTagAttributeMapMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.SetPrincipalTagAttributeMap']['post']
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
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.SetPrincipalTagAttributeMap']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.SetPrincipalTagAttributeMap']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.SetPrincipalTagAttributeMap']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityServiceSetPrincipalTagAttributeMapMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityService.SetPrincipalTagAttributeMap'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityServiceSetPrincipalTagAttributeMap<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.SetPrincipalTagAttributeMap']['post']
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
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.SetPrincipalTagAttributeMap']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.SetPrincipalTagAttributeMap']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.SetPrincipalTagAttributeMap']['post']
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
      getPostXAmzTargetAWSCognitoIdentityServiceSetPrincipalTagAttributeMapMutationOptions<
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

export function getPostXAmzTargetAWSCognitoIdentityServiceTagResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.TagResource',
    '/#X-Amz-Target=AWSCognitoIdentityService.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityServiceTagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSCognitoIdentityService.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSCognitoIdentityService.TagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.TagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityServiceTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityService.TagResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityServiceTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSCognitoIdentityService.TagResource']['post']>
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
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.TagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.TagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSCognitoIdentityServiceTagResourceMutationOptions<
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

export function getPostXAmzTargetAWSCognitoIdentityServiceUnlinkDeveloperIdentityMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.UnlinkDeveloperIdentity',
    '/#X-Amz-Target=AWSCognitoIdentityService.UnlinkDeveloperIdentity',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityServiceUnlinkDeveloperIdentityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UnlinkDeveloperIdentity']['post']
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
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UnlinkDeveloperIdentity']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UnlinkDeveloperIdentity']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UnlinkDeveloperIdentity']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityServiceUnlinkDeveloperIdentityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityService.UnlinkDeveloperIdentity'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityServiceUnlinkDeveloperIdentity<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UnlinkDeveloperIdentity']['post']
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
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UnlinkDeveloperIdentity']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UnlinkDeveloperIdentity']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UnlinkDeveloperIdentity']['post']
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
      getPostXAmzTargetAWSCognitoIdentityServiceUnlinkDeveloperIdentityMutationOptions<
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

export function getPostXAmzTargetAWSCognitoIdentityServiceUnlinkIdentityMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.UnlinkIdentity',
    '/#X-Amz-Target=AWSCognitoIdentityService.UnlinkIdentity',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityServiceUnlinkIdentityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UnlinkIdentity']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UnlinkIdentity']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UnlinkIdentity']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UnlinkIdentity']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityServiceUnlinkIdentityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityService.UnlinkIdentity'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityServiceUnlinkIdentity<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UnlinkIdentity']['post']>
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
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UnlinkIdentity']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UnlinkIdentity']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UnlinkIdentity']['post']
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
      getPostXAmzTargetAWSCognitoIdentityServiceUnlinkIdentityMutationOptions<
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

export function getPostXAmzTargetAWSCognitoIdentityServiceUntagResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.UntagResource',
    '/#X-Amz-Target=AWSCognitoIdentityService.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityServiceUntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UntagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityServiceUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityService.UntagResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityServiceUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UntagResource']['post']>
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
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UntagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UntagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSCognitoIdentityServiceUntagResourceMutationOptions<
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

export function getPostXAmzTargetAWSCognitoIdentityServiceUpdateIdentityPoolMutationKey() {
  return [
    '#X-Amz-Target=AWSCognitoIdentityService.UpdateIdentityPool',
    '/#X-Amz-Target=AWSCognitoIdentityService.UpdateIdentityPool',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSCognitoIdentityServiceUpdateIdentityPoolMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UpdateIdentityPool']['post']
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
          (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UpdateIdentityPool']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UpdateIdentityPool']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UpdateIdentityPool']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSCognitoIdentityServiceUpdateIdentityPoolMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSCognitoIdentityService.UpdateIdentityPool'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSCognitoIdentityServiceUpdateIdentityPool<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UpdateIdentityPool']['post']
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
                (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UpdateIdentityPool']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UpdateIdentityPool']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSCognitoIdentityService.UpdateIdentityPool']['post']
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
      getPostXAmzTargetAWSCognitoIdentityServiceUpdateIdentityPoolMutationOptions<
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
