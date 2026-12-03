import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAndroidenterpriseKey() {
  return ['androidenterprise'] as const
}

export function getGetAndroidenterpriseV1EnterprisesKey(
  options: Parameters<typeof client.androidenterprise.v1.enterprises.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['androidenterprise', '/androidenterprise/v1/enterprises', keyArgs] as const
}

export function useGetAndroidenterpriseV1Enterprises<
  TError = Exclude<
    Awaited<ReturnType<typeof client.androidenterprise.v1.enterprises.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.androidenterprise.v1.enterprises.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.androidenterprise.v1.enterprises.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.androidenterprise.v1.enterprises.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1.enterprises.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidenterpriseV1Enterprises<
  TError = Exclude<
    Awaited<ReturnType<typeof client.androidenterprise.v1.enterprises.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.androidenterprise.v1.enterprises.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.androidenterprise.v1.enterprises.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.androidenterprise.v1.enterprises.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1.enterprises.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAndroidenterpriseV1EnterprisesAcknowledgeNotificationSetKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/acknowledgeNotificationSet',
    'POST',
  ] as const
}

export function usePostAndroidenterpriseV1EnterprisesAcknowledgeNotificationSet<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.androidenterprise.v1.enterprises.acknowledgeNotificationSet.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<typeof client.androidenterprise.v1.enterprises.acknowledgeNotificationSet.post>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        typeof client.androidenterprise.v1.enterprises.acknowledgeNotificationSet.post
      >[0]
      options?: Parameters<
        typeof client.androidenterprise.v1.enterprises.acknowledgeNotificationSet.post
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAndroidenterpriseV1EnterprisesAcknowledgeNotificationSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<typeof client.androidenterprise.v1.enterprises.acknowledgeNotificationSet.post>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          typeof client.androidenterprise.v1.enterprises.acknowledgeNotificationSet.post
        >[0]
        options?: Parameters<
          typeof client.androidenterprise.v1.enterprises.acknowledgeNotificationSet.post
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
              typeof client.androidenterprise.v1.enterprises.acknowledgeNotificationSet.post
            >[0]
            options?: Parameters<
              typeof client.androidenterprise.v1.enterprises.acknowledgeNotificationSet.post
            >[1]
          }
        },
      ) => {
        const { data, error } =
          await client.androidenterprise.v1.enterprises.acknowledgeNotificationSet.post(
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

export function getPostAndroidenterpriseV1EnterprisesCompleteSignupKey() {
  return ['androidenterprise', '/androidenterprise/v1/enterprises/completeSignup', 'POST'] as const
}

export function usePostAndroidenterpriseV1EnterprisesCompleteSignup<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.androidenterprise.v1.enterprises.completeSignup.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.androidenterprise.v1.enterprises.completeSignup.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.androidenterprise.v1.enterprises.completeSignup.post>[0]
      options?: Parameters<typeof client.androidenterprise.v1.enterprises.completeSignup.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAndroidenterpriseV1EnterprisesCompleteSignupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.androidenterprise.v1.enterprises.completeSignup.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.androidenterprise.v1.enterprises.completeSignup.post>[0]
        options?: Parameters<typeof client.androidenterprise.v1.enterprises.completeSignup.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.androidenterprise.v1.enterprises.completeSignup.post>[0]
            options?: Parameters<
              typeof client.androidenterprise.v1.enterprises.completeSignup.post
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidenterprise.v1.enterprises.completeSignup.post(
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

export function getPostAndroidenterpriseV1EnterprisesEnrollKey() {
  return ['androidenterprise', '/androidenterprise/v1/enterprises/enroll', 'POST'] as const
}

export function usePostAndroidenterpriseV1EnterprisesEnroll<
  TError = Exclude<
    Awaited<ReturnType<typeof client.androidenterprise.v1.enterprises.enroll.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.androidenterprise.v1.enterprises.enroll.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.androidenterprise.v1.enterprises.enroll.post>[0]
      options: Parameters<typeof client.androidenterprise.v1.enterprises.enroll.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAndroidenterpriseV1EnterprisesEnrollKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.androidenterprise.v1.enterprises.enroll.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.androidenterprise.v1.enterprises.enroll.post>[0]
        options: Parameters<typeof client.androidenterprise.v1.enterprises.enroll.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.androidenterprise.v1.enterprises.enroll.post>[0]
            options: Parameters<typeof client.androidenterprise.v1.enterprises.enroll.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.androidenterprise.v1.enterprises.enroll.post(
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

export function getPostAndroidenterpriseV1EnterprisesPullNotificationSetKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/pullNotificationSet',
    'POST',
  ] as const
}

export function usePostAndroidenterpriseV1EnterprisesPullNotificationSet<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.androidenterprise.v1.enterprises.pullNotificationSet.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.androidenterprise.v1.enterprises.pullNotificationSet.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.androidenterprise.v1.enterprises.pullNotificationSet.post>[0]
      options?: Parameters<
        typeof client.androidenterprise.v1.enterprises.pullNotificationSet.post
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAndroidenterpriseV1EnterprisesPullNotificationSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<typeof client.androidenterprise.v1.enterprises.pullNotificationSet.post>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          typeof client.androidenterprise.v1.enterprises.pullNotificationSet.post
        >[0]
        options?: Parameters<
          typeof client.androidenterprise.v1.enterprises.pullNotificationSet.post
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
              typeof client.androidenterprise.v1.enterprises.pullNotificationSet.post
            >[0]
            options?: Parameters<
              typeof client.androidenterprise.v1.enterprises.pullNotificationSet.post
            >[1]
          }
        },
      ) => {
        const { data, error } =
          await client.androidenterprise.v1.enterprises.pullNotificationSet.post(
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

export function getPostAndroidenterpriseV1EnterprisesSignupUrlKey() {
  return ['androidenterprise', '/androidenterprise/v1/enterprises/signupUrl', 'POST'] as const
}

export function usePostAndroidenterpriseV1EnterprisesSignupUrl<
  TError = Exclude<
    Awaited<ReturnType<typeof client.androidenterprise.v1.enterprises.signupUrl.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.androidenterprise.v1.enterprises.signupUrl.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.androidenterprise.v1.enterprises.signupUrl.post>[0]
      options?: Parameters<typeof client.androidenterprise.v1.enterprises.signupUrl.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAndroidenterpriseV1EnterprisesSignupUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.androidenterprise.v1.enterprises.signupUrl.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.androidenterprise.v1.enterprises.signupUrl.post>[0]
        options?: Parameters<typeof client.androidenterprise.v1.enterprises.signupUrl.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.androidenterprise.v1.enterprises.signupUrl.post>[0]
            options?: Parameters<typeof client.androidenterprise.v1.enterprises.signupUrl.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.androidenterprise.v1.enterprises.signupUrl.post(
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

export function getGetAndroidenterpriseV1EnterprisesEnterpriseIdKey(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
) {
  return ['androidenterprise', '/androidenterprise/v1/enterprises/{enterpriseId}', params] as const
}

export function useGetAndroidenterpriseV1EnterprisesEnterpriseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidenterpriseV1EnterprisesEnterpriseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAndroidenterpriseV1EnterprisesEnterpriseIdAccountKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/account',
    'PUT',
  ] as const
}

export function usePutAndroidenterpriseV1EnterprisesEnterpriseIdAccount<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['account']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['account']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['account']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['account']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAndroidenterpriseV1EnterprisesEnterpriseIdAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['account']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['account']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['account']['put']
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
              ReturnType<typeof client.androidenterprise.v1.enterprises>['account']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['account']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .account.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdCreateEnrollmentTokenKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/createEnrollmentToken',
    'POST',
  ] as const
}

export function usePostAndroidenterpriseV1EnterprisesEnterpriseIdCreateEnrollmentToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['createEnrollmentToken']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.androidenterprise.v1.enterprises
            >['createEnrollmentToken']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            typeof client.androidenterprise.v1.enterprises
          >['createEnrollmentToken']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.androidenterprise.v1.enterprises
          >['createEnrollmentToken']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostAndroidenterpriseV1EnterprisesEnterpriseIdCreateEnrollmentTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.androidenterprise.v1.enterprises
            >['createEnrollmentToken']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            typeof client.androidenterprise.v1.enterprises
          >['createEnrollmentToken']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.androidenterprise.v1.enterprises
          >['createEnrollmentToken']['post']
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
              ReturnType<
                typeof client.androidenterprise.v1.enterprises
              >['createEnrollmentToken']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.androidenterprise.v1.enterprises
              >['createEnrollmentToken']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .createEnrollmentToken.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdCreateWebTokenKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/createWebToken',
    'POST',
  ] as const
}

export function usePostAndroidenterpriseV1EnterprisesEnterpriseIdCreateWebToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['createWebToken']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['createWebToken']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['createWebToken']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['createWebToken']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAndroidenterpriseV1EnterprisesEnterpriseIdCreateWebTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['createWebToken']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['createWebToken']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['createWebToken']['post']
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
              ReturnType<typeof client.androidenterprise.v1.enterprises>['createWebToken']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['createWebToken']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .createWebToken.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesKey(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/groupLicenses',
    params,
  ] as const
}

export function useGetAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicenses<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .groupLicenses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicenses<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .groupLicenses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdKey(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']
  >[0],
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/groupLicenses/{groupLicenseId}',
    params,
    params2,
  ] as const
}

export function useGetAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .groupLicenses(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .groupLicenses(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdUsersKey(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']
  >[0],
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/groupLicenses/{groupLicenseId}/users',
    params,
    params2,
  ] as const
}

export function useGetAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdUsers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']
        >['users']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']
            >['users']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']
      >['users']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdUsersKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']
            >['users']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .groupLicenses(params2)
          .users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdUsers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']
        >['users']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']
            >['users']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']
      >['users']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdUsersKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']
            >['users']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .groupLicenses(params2)
          .users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAndroidenterpriseV1EnterprisesEnterpriseIdProductsKey(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['products']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/products',
    params,
    keyArgs,
  ] as const
}

export function useGetAndroidenterpriseV1EnterprisesEnterpriseIdProducts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['products']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdProductsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .products.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidenterpriseV1EnterprisesEnterpriseIdProducts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['products']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdProductsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .products.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdKey(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/products/{productId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .products(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .products(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdAppRestrictionsSchemaKey(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
    >['appRestrictionsSchema']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/products/{productId}/appRestrictionsSchema',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdAppRestrictionsSchema<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
        >['appRestrictionsSchema']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
            >['appRestrictionsSchema']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
      >['appRestrictionsSchema']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdAppRestrictionsSchemaKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
            >['appRestrictionsSchema']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .products(params2)
          .appRestrictionsSchema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdAppRestrictionsSchema<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
        >['appRestrictionsSchema']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
            >['appRestrictionsSchema']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
      >['appRestrictionsSchema']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdAppRestrictionsSchemaKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
            >['appRestrictionsSchema']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .products(params2)
          .appRestrictionsSchema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdApproveKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/products/{productId}/approve',
    'POST',
  ] as const
}

export function usePostAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdApprove<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
        >['approve']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
            >['approve']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
          >['approve']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
          >['approve']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdApproveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
            >['approve']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
          >['approve']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
          >['approve']['post']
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
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
              >['approve']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
              >['approve']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .products(params2)
          .approve.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdGenerateApprovalUrlKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/products/{productId}/generateApprovalUrl',
    'POST',
  ] as const
}

export function usePostAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdGenerateApprovalUrl<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
        >['generateApprovalUrl']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
            >['generateApprovalUrl']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
          >['generateApprovalUrl']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
          >['generateApprovalUrl']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdGenerateApprovalUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
            >['generateApprovalUrl']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
          >['generateApprovalUrl']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
          >['generateApprovalUrl']['post']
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
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
              >['generateApprovalUrl']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
              >['generateApprovalUrl']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .products(params2)
          .generateApprovalUrl.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdManagedConfigurationsSettingsKey(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>[0],
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/products/{productId}/managedConfigurationsSettings',
    params,
    params2,
  ] as const
}

export function useGetAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdManagedConfigurationsSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
        >['managedConfigurationsSettings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
            >['managedConfigurationsSettings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
      >['managedConfigurationsSettings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdManagedConfigurationsSettingsKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
            >['managedConfigurationsSettings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .products(params2)
          .managedConfigurationsSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdManagedConfigurationsSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
        >['managedConfigurationsSettings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
            >['managedConfigurationsSettings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
      >['managedConfigurationsSettings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdManagedConfigurationsSettingsKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
            >['managedConfigurationsSettings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .products(params2)
          .managedConfigurationsSettings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdPermissionsKey(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>[0],
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/products/{productId}/permissions',
    params,
    params2,
  ] as const
}

export function useGetAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
        >['permissions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
            >['permissions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
      >['permissions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdPermissionsKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
            >['permissions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .products(params2)
          .permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
        >['permissions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
            >['permissions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
      >['permissions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdPermissionsKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
            >['permissions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .products(params2)
          .permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdUnapproveKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/products/{productId}/unapprove',
    'POST',
  ] as const
}

export function usePostAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdUnapprove<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
        >['unapprove']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
            >['unapprove']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
          >['unapprove']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
          >['unapprove']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdUnapproveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
            >['unapprove']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
          >['unapprove']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
          >['unapprove']['post']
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
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
              >['unapprove']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
              >['unapprove']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .products(params2)
          .unapprove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdSendTestPushNotificationKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/sendTestPushNotification',
    'POST',
  ] as const
}

export function usePostAndroidenterpriseV1EnterprisesEnterpriseIdSendTestPushNotification<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.androidenterprise.v1.enterprises
        >['sendTestPushNotification']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.androidenterprise.v1.enterprises
            >['sendTestPushNotification']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            typeof client.androidenterprise.v1.enterprises
          >['sendTestPushNotification']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.androidenterprise.v1.enterprises
          >['sendTestPushNotification']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostAndroidenterpriseV1EnterprisesEnterpriseIdSendTestPushNotificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.androidenterprise.v1.enterprises
            >['sendTestPushNotification']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            typeof client.androidenterprise.v1.enterprises
          >['sendTestPushNotification']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.androidenterprise.v1.enterprises
          >['sendTestPushNotification']['post']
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
              ReturnType<
                typeof client.androidenterprise.v1.enterprises
              >['sendTestPushNotification']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.androidenterprise.v1.enterprises
              >['sendTestPushNotification']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .sendTestPushNotification.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKey(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccount']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/serviceAccount',
    params,
    keyArgs,
  ] as const
}

export function useGetAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccount<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccount']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccount']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccount']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccount']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .serviceAccount.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccount<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccount']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccount']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccount']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccount']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .serviceAccount.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysKey(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/serviceAccountKeys',
    params,
  ] as const
}

export function useGetAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeys<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .serviceAccountKeys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeys<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .serviceAccountKeys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/serviceAccountKeys',
    'POST',
  ] as const
}

export function usePostAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeys<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']['post']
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
              ReturnType<
                typeof client.androidenterprise.v1.enterprises
              >['serviceAccountKeys']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.androidenterprise.v1.enterprises
              >['serviceAccountKeys']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .serviceAccountKeys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysKeyIdKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/serviceAccountKeys/{keyId}',
    'DELETE',
  ] as const
}

export function useDeleteAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysKeyId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysKeyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']
          >['delete']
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
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .serviceAccountKeys(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutKey(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/storeLayout',
    params,
  ] as const
}

export function useGetAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayout<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .storeLayout.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayout<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .storeLayout.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/storeLayout',
    'PUT',
  ] as const
}

export function usePutAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayout<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['put']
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
              ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .storeLayout.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesKey(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/storeLayout/pages',
    params,
  ] as const
}

export function useGetAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPages<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.androidenterprise.v1.enterprises
            >['storeLayout']['pages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.androidenterprise.v1.enterprises
            >['storeLayout']['pages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .storeLayout.pages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPages<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.androidenterprise.v1.enterprises
            >['storeLayout']['pages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.androidenterprise.v1.enterprises
            >['storeLayout']['pages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .storeLayout.pages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/storeLayout/pages',
    'POST',
  ] as const
}

export function usePostAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPages<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.androidenterprise.v1.enterprises
            >['storeLayout']['pages']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.androidenterprise.v1.enterprises
            >['storeLayout']['pages']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']['post']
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
              ReturnType<
                typeof client.androidenterprise.v1.enterprises
              >['storeLayout']['pages']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.androidenterprise.v1.enterprises
              >['storeLayout']['pages']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .storeLayout.pages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdKey(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
  >[0],
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/storeLayout/pages/{pageId}',
    params,
    params2,
  ] as const
}

export function useGetAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .storeLayout.pages(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .storeLayout.pages(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/storeLayout/pages/{pageId}',
    'PUT',
  ] as const
}

export function usePutAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
          >['put']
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
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .storeLayout.pages(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/storeLayout/pages/{pageId}',
    'DELETE',
  ] as const
}

export function useDeleteAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
          >['delete']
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
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .storeLayout.pages(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersKey(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
  >[0],
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/storeLayout/pages/{pageId}/clusters',
    params,
    params2,
  ] as const
}

export function useGetAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClusters<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
        >['clusters']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
            >['clusters']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
      >['clusters']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
            >['clusters']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .storeLayout.pages(params2)
          .clusters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClusters<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
        >['clusters']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
            >['clusters']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
      >['clusters']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
            >['clusters']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .storeLayout.pages(params2)
          .clusters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/storeLayout/pages/{pageId}/clusters',
    'POST',
  ] as const
}

export function usePostAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClusters<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
        >['clusters']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
            >['clusters']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
          >['clusters']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
          >['clusters']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
            >['clusters']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
          >['clusters']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
          >['clusters']['post']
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
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
              >['clusters']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
              >['clusters']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .storeLayout.pages(params2)
          .clusters.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdKey(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
    >['clusters']
  >[0],
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/storeLayout/pages/{pageId}/clusters/{clusterId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
          >['clusters']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
    >['clusters']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
              >['clusters']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
        >['clusters']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
              >['clusters']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .storeLayout.pages(params2)
          .clusters(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
          >['clusters']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
    >['clusters']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
              >['clusters']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
        >['clusters']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
              >['clusters']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .storeLayout.pages(params2)
          .clusters(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/storeLayout/pages/{pageId}/clusters/{clusterId}',
    'PUT',
  ] as const
}

export function usePutAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
          >['clusters']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
    >['clusters']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
              >['clusters']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
            >['clusters']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
            >['clusters']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
              >['clusters']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
            >['clusters']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
            >['clusters']
          >['put']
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
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
                >['clusters']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
                >['clusters']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .storeLayout.pages(params2)
          .clusters(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/storeLayout/pages/{pageId}/clusters/{clusterId}',
    'DELETE',
  ] as const
}

export function useDeleteAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
          >['clusters']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
    >['clusters']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
              >['clusters']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
            >['clusters']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
            >['clusters']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
              >['clusters']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
            >['clusters']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
            >['clusters']
          >['delete']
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
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
                >['clusters']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
                >['clusters']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .storeLayout.pages(params2)
          .clusters(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdUnenrollKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/unenroll',
    'POST',
  ] as const
}

export function usePostAndroidenterpriseV1EnterprisesEnterpriseIdUnenroll<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['unenroll']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['unenroll']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['unenroll']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['unenroll']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAndroidenterpriseV1EnterprisesEnterpriseIdUnenrollKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['unenroll']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['unenroll']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['unenroll']['post']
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
              ReturnType<typeof client.androidenterprise.v1.enterprises>['unenroll']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['unenroll']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .unenroll.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersKey(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users',
    params,
    keyArgs,
  ] as const
}

export function useGetAndroidenterpriseV1EnterprisesEnterpriseIdUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidenterpriseV1EnterprisesEnterpriseIdUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdUsersKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users',
    'POST',
  ] as const
}

export function usePostAndroidenterpriseV1EnterprisesEnterpriseIdUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAndroidenterpriseV1EnterprisesEnterpriseIdUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['post']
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
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdKey(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}',
    params,
    params2,
  ] as const
}

export function useGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}',
    'PUT',
  ] as const
}

export function usePutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['put']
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
              ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}',
    'DELETE',
  ] as const
}

export function useDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['delete']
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
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAuthenticationTokenKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/authenticationToken',
    'POST',
  ] as const
}

export function usePostAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAuthenticationToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
        >['authenticationToken']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['authenticationToken']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
          >['authenticationToken']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
          >['authenticationToken']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAuthenticationTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['authenticationToken']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
          >['authenticationToken']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
          >['authenticationToken']['post']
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
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['authenticationToken']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['authenticationToken']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .authenticationToken.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSetKey(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/availableProductSet',
    params,
    params2,
  ] as const
}

export function useGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSet<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
        >['availableProductSet']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['availableProductSet']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
      >['availableProductSet']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSetKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['availableProductSet']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .availableProductSet.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSet<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
        >['availableProductSet']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['availableProductSet']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
      >['availableProductSet']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSetKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['availableProductSet']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .availableProductSet.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSetKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/availableProductSet',
    'PUT',
  ] as const
}

export function usePutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSet<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
        >['availableProductSet']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['availableProductSet']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
          >['availableProductSet']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
          >['availableProductSet']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['availableProductSet']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
          >['availableProductSet']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
          >['availableProductSet']['put']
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
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['availableProductSet']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['availableProductSet']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .availableProductSet.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDeviceAccessKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/deviceAccess',
    'DELETE',
  ] as const
}

export function useDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDeviceAccess<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
        >['deviceAccess']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['deviceAccess']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
          >['deviceAccess']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
          >['deviceAccess']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDeviceAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['deviceAccess']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
          >['deviceAccess']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
          >['deviceAccess']['delete']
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
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['deviceAccess']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['deviceAccess']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .deviceAccess.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesKey(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices',
    params,
    params2,
  ] as const
}

export function useGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevices<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
        >['devices']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['devices']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
      >['devices']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['devices']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevices<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
        >['devices']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['devices']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
      >['devices']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['devices']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdKey(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
  >[0],
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices/{deviceId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['devices']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['devices']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .devices(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['devices']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['devices']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .devices(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices/{deviceId}',
    'PUT',
  ] as const
}

export function usePutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['devices']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['devices']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['devices']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['devices']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['devices']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['devices']
          >['put']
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
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
                >['devices']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
                >['devices']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .devices(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdForceReportUploadKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices/{deviceId}/forceReportUpload',
    'POST',
  ] as const
}

export function usePostAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdForceReportUpload<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
        >['forceReportUpload']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['devices']
            >['forceReportUpload']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['devices']
          >['forceReportUpload']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['devices']
          >['forceReportUpload']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdForceReportUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['devices']
            >['forceReportUpload']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['devices']
          >['forceReportUpload']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['devices']
          >['forceReportUpload']['post']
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
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
                >['devices']
              >['forceReportUpload']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
                >['devices']
              >['forceReportUpload']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .devices(params3)
          .forceReportUpload.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsKey(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
  >[0],
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices/{deviceId}/installs',
    params,
    params2,
    params3,
  ] as const
}

export function useGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstalls<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
        >['installs']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['devices']
            >['installs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
      >['installs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['devices']
            >['installs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .devices(params3)
          .installs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstalls<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
        >['installs']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['devices']
            >['installs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
      >['installs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['devices']
            >['installs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .devices(params3)
          .installs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdKey(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >['installs']
  >[0],
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices/{deviceId}/installs/{installId}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function useGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['devices']
          >['installs']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >['installs']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
                >['devices']
              >['installs']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
        >['installs']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdKey(
            params,
            params2,
            params3,
            params4,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
                >['devices']
              >['installs']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .devices(params3)
          .installs(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['devices']
          >['installs']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >['installs']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
                >['devices']
              >['installs']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
        >['installs']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdKey(
            params,
            params2,
            params3,
            params4,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
                >['devices']
              >['installs']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .devices(params3)
          .installs(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices/{deviceId}/installs/{installId}',
    'PUT',
  ] as const
}

export function usePutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['devices']
          >['installs']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >['installs']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
                >['devices']
              >['installs']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['devices']
            >['installs']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['devices']
            >['installs']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
                >['devices']
              >['installs']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['devices']
            >['installs']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['devices']
            >['installs']
          >['put']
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
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
                  >['devices']
                >['installs']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
                  >['devices']
                >['installs']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .devices(params3)
          .installs(params4)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices/{deviceId}/installs/{installId}',
    'DELETE',
  ] as const
}

export function useDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['devices']
          >['installs']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >['installs']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
                >['devices']
              >['installs']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['devices']
            >['installs']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['devices']
            >['installs']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
                >['devices']
              >['installs']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['devices']
            >['installs']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['devices']
            >['installs']
          >['delete']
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
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
                  >['devices']
                >['installs']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
                  >['devices']
                >['installs']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .devices(params3)
          .installs(params4)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceKey(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
  >[0],
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices/{deviceId}/managedConfigurationsForDevice',
    params,
    params2,
    params3,
  ] as const
}

export function useGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDevice<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
        >['managedConfigurationsForDevice']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['devices']
            >['managedConfigurationsForDevice']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
      >['managedConfigurationsForDevice']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['devices']
            >['managedConfigurationsForDevice']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .devices(params3)
          .managedConfigurationsForDevice.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDevice<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
        >['managedConfigurationsForDevice']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['devices']
            >['managedConfigurationsForDevice']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
      >['managedConfigurationsForDevice']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['devices']
            >['managedConfigurationsForDevice']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .devices(params3)
          .managedConfigurationsForDevice.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdKey(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >['managedConfigurationsForDevice']
  >[0],
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices/{deviceId}/managedConfigurationsForDevice/{managedConfigurationForDeviceId}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function useGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['devices']
          >['managedConfigurationsForDevice']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >['managedConfigurationsForDevice']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
                >['devices']
              >['managedConfigurationsForDevice']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
        >['managedConfigurationsForDevice']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdKey(
            params,
            params2,
            params3,
            params4,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
                >['devices']
              >['managedConfigurationsForDevice']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .devices(params3)
          .managedConfigurationsForDevice(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['devices']
          >['managedConfigurationsForDevice']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >['managedConfigurationsForDevice']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
                >['devices']
              >['managedConfigurationsForDevice']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
        >['managedConfigurationsForDevice']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdKey(
            params,
            params2,
            params3,
            params4,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
                >['devices']
              >['managedConfigurationsForDevice']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .devices(params3)
          .managedConfigurationsForDevice(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices/{deviceId}/managedConfigurationsForDevice/{managedConfigurationForDeviceId}',
    'PUT',
  ] as const
}

export function usePutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['devices']
          >['managedConfigurationsForDevice']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >['managedConfigurationsForDevice']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
                >['devices']
              >['managedConfigurationsForDevice']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['devices']
            >['managedConfigurationsForDevice']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['devices']
            >['managedConfigurationsForDevice']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
                >['devices']
              >['managedConfigurationsForDevice']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['devices']
            >['managedConfigurationsForDevice']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['devices']
            >['managedConfigurationsForDevice']
          >['put']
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
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
                  >['devices']
                >['managedConfigurationsForDevice']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
                  >['devices']
                >['managedConfigurationsForDevice']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .devices(params3)
          .managedConfigurationsForDevice(params4)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices/{deviceId}/managedConfigurationsForDevice/{managedConfigurationForDeviceId}',
    'DELETE',
  ] as const
}

export function useDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['devices']
          >['managedConfigurationsForDevice']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >['managedConfigurationsForDevice']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
                >['devices']
              >['managedConfigurationsForDevice']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['devices']
            >['managedConfigurationsForDevice']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['devices']
            >['managedConfigurationsForDevice']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
                >['devices']
              >['managedConfigurationsForDevice']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['devices']
            >['managedConfigurationsForDevice']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['devices']
            >['managedConfigurationsForDevice']
          >['delete']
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
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
                  >['devices']
                >['managedConfigurationsForDevice']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
                  >['devices']
                >['managedConfigurationsForDevice']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .devices(params3)
          .managedConfigurationsForDevice(params4)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdStateKey(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
  >[0],
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices/{deviceId}/state',
    params,
    params2,
    params3,
  ] as const
}

export function useGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdState<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
        >['state']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['devices']
            >['state']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
      >['state']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdStateKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['devices']
            >['state']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .devices(params3)
          .state.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdState<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
        >['state']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['devices']
            >['state']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
      >['state']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdStateKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['devices']
            >['state']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .devices(params3)
          .state.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdStateKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices/{deviceId}/state',
    'PUT',
  ] as const
}

export function usePutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdState<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
        >['state']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['devices']
            >['state']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['devices']
          >['state']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['devices']
          >['state']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdStateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['devices']
            >['state']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['devices']
          >['state']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['devices']
          >['state']['put']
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
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
                >['devices']
              >['state']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
                >['devices']
              >['state']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .devices(params3)
          .state.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsKey(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/entitlements',
    params,
    params2,
  ] as const
}

export function useGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlements<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
        >['entitlements']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['entitlements']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
      >['entitlements']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['entitlements']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .entitlements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlements<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
        >['entitlements']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['entitlements']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
      >['entitlements']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['entitlements']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .entitlements.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdKey(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['entitlements']
  >[0],
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/entitlements/{entitlementId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
          >['entitlements']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['entitlements']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['entitlements']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
        >['entitlements']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['entitlements']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .entitlements(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
          >['entitlements']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['entitlements']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['entitlements']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
        >['entitlements']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['entitlements']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .entitlements(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/entitlements/{entitlementId}',
    'PUT',
  ] as const
}

export function usePutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
          >['entitlements']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['entitlements']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['entitlements']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['entitlements']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['entitlements']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['entitlements']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['entitlements']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['entitlements']
          >['put']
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
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
                >['entitlements']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
                >['entitlements']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .entitlements(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/entitlements/{entitlementId}',
    'DELETE',
  ] as const
}

export function useDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
          >['entitlements']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['entitlements']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['entitlements']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['entitlements']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['entitlements']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['entitlements']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['entitlements']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['entitlements']
          >['delete']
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
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
                >['entitlements']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
                >['entitlements']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .entitlements(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserKey(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/managedConfigurationsForUser',
    params,
    params2,
  ] as const
}

export function useGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUser<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
        >['managedConfigurationsForUser']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['managedConfigurationsForUser']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
      >['managedConfigurationsForUser']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['managedConfigurationsForUser']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .managedConfigurationsForUser.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUser<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
        >['managedConfigurationsForUser']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['managedConfigurationsForUser']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
      >['managedConfigurationsForUser']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['managedConfigurationsForUser']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .managedConfigurationsForUser.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdKey(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
    >['managedConfigurationsForUser']
  >[0],
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/managedConfigurationsForUser/{managedConfigurationForUserId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
          >['managedConfigurationsForUser']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
    >['managedConfigurationsForUser']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['managedConfigurationsForUser']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
        >['managedConfigurationsForUser']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['managedConfigurationsForUser']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .managedConfigurationsForUser(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
          >['managedConfigurationsForUser']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
    >['managedConfigurationsForUser']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['managedConfigurationsForUser']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
        >['managedConfigurationsForUser']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['managedConfigurationsForUser']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .managedConfigurationsForUser(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/managedConfigurationsForUser/{managedConfigurationForUserId}',
    'PUT',
  ] as const
}

export function usePutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
          >['managedConfigurationsForUser']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
    >['managedConfigurationsForUser']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['managedConfigurationsForUser']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['managedConfigurationsForUser']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['managedConfigurationsForUser']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['managedConfigurationsForUser']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['managedConfigurationsForUser']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['managedConfigurationsForUser']
          >['put']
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
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
                >['managedConfigurationsForUser']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
                >['managedConfigurationsForUser']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .managedConfigurationsForUser(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/managedConfigurationsForUser/{managedConfigurationForUserId}',
    'DELETE',
  ] as const
}

export function useDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
          >['managedConfigurationsForUser']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
    >['managedConfigurationsForUser']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['managedConfigurationsForUser']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['managedConfigurationsForUser']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['managedConfigurationsForUser']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
              >['managedConfigurationsForUser']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['managedConfigurationsForUser']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
            >['managedConfigurationsForUser']
          >['delete']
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
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
                >['managedConfigurationsForUser']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
                >['managedConfigurationsForUser']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .users(params2)
          .managedConfigurationsForUser(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsKey(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/webApps',
    params,
  ] as const
}

export function useGetAndroidenterpriseV1EnterprisesEnterpriseIdWebApps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .webApps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidenterpriseV1EnterprisesEnterpriseIdWebApps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .webApps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/webApps',
    'POST',
  ] as const
}

export function usePostAndroidenterpriseV1EnterprisesEnterpriseIdWebApps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']['post']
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
              ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .webApps.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdKey(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>[0],
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/webApps/{webAppId}',
    params,
    params2,
  ] as const
}

export function useGetAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .webApps(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .webApps(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/webApps/{webAppId}',
    'PUT',
  ] as const
}

export function usePutAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>['put']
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
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .webApps(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/webApps/{webAppId}',
    'DELETE',
  ] as const
}

export function useDeleteAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']
          >['delete']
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
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(params)
          .webApps(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAndroidenterpriseV1PermissionsPermissionIdKey(
  params: Parameters<typeof client.androidenterprise.v1.permissions>[0],
  options?: Parameters<ReturnType<typeof client.androidenterprise.v1.permissions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'androidenterprise',
    '/androidenterprise/v1/permissions/{permissionId}',
    params,
    keyArgs,
  ] as const
}

export function useGetAndroidenterpriseV1PermissionsPermissionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.androidenterprise.v1.permissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.permissions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.androidenterprise.v1.permissions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.androidenterprise.v1.permissions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1PermissionsPermissionIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.androidenterprise.v1.permissions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .permissions(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidenterpriseV1PermissionsPermissionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.androidenterprise.v1.permissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.permissions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.androidenterprise.v1.permissions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.androidenterprise.v1.permissions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidenterpriseV1PermissionsPermissionIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.androidenterprise.v1.permissions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidenterprise.v1
          .permissions(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
