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

export function getAndroidenterpriseKey() {
  return ['androidenterprise'] as const
}

export function getAndroidenterpriseV1EnterprisesQueryKey(
  options: Parameters<typeof client.androidenterprise.v1.enterprises.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['androidenterprise', '/androidenterprise/v1/enterprises', keyArgs] as const
}

export function getAndroidenterpriseV1EnterprisesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.androidenterprise.v1.enterprises.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.androidenterprise.v1.enterprises.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.androidenterprise.v1.enterprises.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.androidenterprise.v1.enterprises.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAndroidenterpriseV1EnterprisesQueryKey>
  >({
    queryKey: getAndroidenterpriseV1EnterprisesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidenterprise.v1.enterprises.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidenterpriseV1Enterprises<
  TData = Extract<
    Awaited<ReturnType<typeof client.androidenterprise.v1.enterprises.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.androidenterprise.v1.enterprises.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.androidenterprise.v1.enterprises.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidenterpriseV1EnterprisesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.androidenterprise.v1.enterprises.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAndroidenterpriseV1EnterprisesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidenterpriseV1Enterprises<
  TData = Extract<
    Awaited<ReturnType<typeof client.androidenterprise.v1.enterprises.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.androidenterprise.v1.enterprises.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.androidenterprise.v1.enterprises.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidenterpriseV1EnterprisesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.androidenterprise.v1.enterprises.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAndroidenterpriseV1EnterprisesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAndroidenterpriseV1EnterprisesAcknowledgeNotificationSetMutationKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/acknowledgeNotificationSet',
    'POST',
  ] as const
}

export function getPostAndroidenterpriseV1EnterprisesAcknowledgeNotificationSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.androidenterprise.v1.enterprises.acknowledgeNotificationSet.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<typeof client.androidenterprise.v1.enterprises.acknowledgeNotificationSet.post>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        typeof client.androidenterprise.v1.enterprises.acknowledgeNotificationSet.post
      >[0]
      options?: Parameters<
        typeof client.androidenterprise.v1.enterprises.acknowledgeNotificationSet.post
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAndroidenterpriseV1EnterprisesAcknowledgeNotificationSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } =
        await client.androidenterprise.v1.enterprises.acknowledgeNotificationSet.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAndroidenterpriseV1EnterprisesAcknowledgeNotificationSet<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.androidenterprise.v1.enterprises.acknowledgeNotificationSet.post>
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
            ReturnType<
              typeof client.androidenterprise.v1.enterprises.acknowledgeNotificationSet.post
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            typeof client.androidenterprise.v1.enterprises.acknowledgeNotificationSet.post
          >[0]
          options?: Parameters<
            typeof client.androidenterprise.v1.enterprises.acknowledgeNotificationSet.post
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
    getPostAndroidenterpriseV1EnterprisesAcknowledgeNotificationSetMutationOptions<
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

export function getPostAndroidenterpriseV1EnterprisesCompleteSignupMutationKey() {
  return ['androidenterprise', '/androidenterprise/v1/enterprises/completeSignup', 'POST'] as const
}

export function getPostAndroidenterpriseV1EnterprisesCompleteSignupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.androidenterprise.v1.enterprises.completeSignup.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.androidenterprise.v1.enterprises.completeSignup.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.androidenterprise.v1.enterprises.completeSignup.post>[0]
      options?: Parameters<typeof client.androidenterprise.v1.enterprises.completeSignup.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAndroidenterpriseV1EnterprisesCompleteSignupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidenterprise.v1.enterprises.completeSignup.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAndroidenterpriseV1EnterprisesCompleteSignup<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.androidenterprise.v1.enterprises.completeSignup.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.androidenterprise.v1.enterprises.completeSignup.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.androidenterprise.v1.enterprises.completeSignup.post>[0]
          options?: Parameters<
            typeof client.androidenterprise.v1.enterprises.completeSignup.post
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
  const mutationDefaults = getPostAndroidenterpriseV1EnterprisesCompleteSignupMutationOptions<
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

export function getPostAndroidenterpriseV1EnterprisesEnrollMutationKey() {
  return ['androidenterprise', '/androidenterprise/v1/enterprises/enroll', 'POST'] as const
}

export function getPostAndroidenterpriseV1EnterprisesEnrollMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.androidenterprise.v1.enterprises.enroll.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.androidenterprise.v1.enterprises.enroll.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.androidenterprise.v1.enterprises.enroll.post>[0]
      options: Parameters<typeof client.androidenterprise.v1.enterprises.enroll.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAndroidenterpriseV1EnterprisesEnrollMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidenterprise.v1.enterprises.enroll.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAndroidenterpriseV1EnterprisesEnroll<
  TError = Exclude<
    Awaited<ReturnType<typeof client.androidenterprise.v1.enterprises.enroll.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.androidenterprise.v1.enterprises.enroll.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.androidenterprise.v1.enterprises.enroll.post>[0]
          options: Parameters<typeof client.androidenterprise.v1.enterprises.enroll.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAndroidenterpriseV1EnterprisesEnrollMutationOptions<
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

export function getPostAndroidenterpriseV1EnterprisesPullNotificationSetMutationKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/pullNotificationSet',
    'POST',
  ] as const
}

export function getPostAndroidenterpriseV1EnterprisesPullNotificationSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.androidenterprise.v1.enterprises.pullNotificationSet.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.androidenterprise.v1.enterprises.pullNotificationSet.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.androidenterprise.v1.enterprises.pullNotificationSet.post>[0]
      options?: Parameters<
        typeof client.androidenterprise.v1.enterprises.pullNotificationSet.post
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAndroidenterpriseV1EnterprisesPullNotificationSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } =
        await client.androidenterprise.v1.enterprises.pullNotificationSet.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAndroidenterpriseV1EnterprisesPullNotificationSet<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.androidenterprise.v1.enterprises.pullNotificationSet.post>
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
            ReturnType<typeof client.androidenterprise.v1.enterprises.pullNotificationSet.post>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            typeof client.androidenterprise.v1.enterprises.pullNotificationSet.post
          >[0]
          options?: Parameters<
            typeof client.androidenterprise.v1.enterprises.pullNotificationSet.post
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
  const mutationDefaults = getPostAndroidenterpriseV1EnterprisesPullNotificationSetMutationOptions<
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

export function getPostAndroidenterpriseV1EnterprisesSignupUrlMutationKey() {
  return ['androidenterprise', '/androidenterprise/v1/enterprises/signupUrl', 'POST'] as const
}

export function getPostAndroidenterpriseV1EnterprisesSignupUrlMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.androidenterprise.v1.enterprises.signupUrl.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.androidenterprise.v1.enterprises.signupUrl.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.androidenterprise.v1.enterprises.signupUrl.post>[0]
      options?: Parameters<typeof client.androidenterprise.v1.enterprises.signupUrl.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAndroidenterpriseV1EnterprisesSignupUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidenterprise.v1.enterprises.signupUrl.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAndroidenterpriseV1EnterprisesSignupUrl<
  TError = Exclude<
    Awaited<ReturnType<typeof client.androidenterprise.v1.enterprises.signupUrl.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.androidenterprise.v1.enterprises.signupUrl.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.androidenterprise.v1.enterprises.signupUrl.post>[0]
          options?: Parameters<typeof client.androidenterprise.v1.enterprises.signupUrl.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAndroidenterpriseV1EnterprisesSignupUrlMutationOptions<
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

export function getAndroidenterpriseV1EnterprisesEnterpriseIdQueryKey(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
) {
  return ['androidenterprise', '/androidenterprise/v1/enterprises/{enterpriseId}', params] as const
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdQueryKey>
  >({
    queryKey: getAndroidenterpriseV1EnterprisesEnterpriseIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidenterpriseV1EnterprisesEnterpriseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidenterpriseV1EnterprisesEnterpriseId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAndroidenterpriseV1EnterprisesEnterpriseIdAccountMutationKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/account',
    'PUT',
  ] as const
}

export function getPutAndroidenterpriseV1EnterprisesEnterpriseIdAccountMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['account']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.androidenterprise.v1.enterprises>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['account']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['account']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['account']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAndroidenterpriseV1EnterprisesEnterpriseIdAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .account.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAndroidenterpriseV1EnterprisesEnterpriseIdAccount<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['account']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['account']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['account']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['account']['put']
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
  const mutationDefaults = getPutAndroidenterpriseV1EnterprisesEnterpriseIdAccountMutationOptions<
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

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdCreateEnrollmentTokenMutationKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/createEnrollmentToken',
    'POST',
  ] as const
}

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdCreateEnrollmentTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['createEnrollmentToken']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.androidenterprise.v1.enterprises>[0]) {
  return mutationOptions<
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
    {
      body?: Parameters<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['createEnrollmentToken']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['createEnrollmentToken']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAndroidenterpriseV1EnterprisesEnterpriseIdCreateEnrollmentTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .createEnrollmentToken.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getPostAndroidenterpriseV1EnterprisesEnterpriseIdCreateEnrollmentTokenMutationOptions<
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

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdCreateWebTokenMutationKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/createWebToken',
    'POST',
  ] as const
}

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdCreateWebTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['createWebToken']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.androidenterprise.v1.enterprises>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['createWebToken']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['createWebToken']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['createWebToken']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAndroidenterpriseV1EnterprisesEnterpriseIdCreateWebTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .createWebToken.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['createWebToken']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['createWebToken']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['createWebToken']['post']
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
    getPostAndroidenterpriseV1EnterprisesEnterpriseIdCreateWebTokenMutationOptions<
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

export function getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesQueryKey(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/groupLicenses',
    params,
  ] as const
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesQueryKey>
  >({
    queryKey: getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .groupLicenses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicenses<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicenses<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdQueryKey(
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

export function getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']>['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdQueryKey
    >
  >({
    queryKey: getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .groupLicenses(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdUsersQueryKey(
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

export function getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdUsersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']
        >['users']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']
    >['users']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdUsersQueryKey
    >
  >({
    queryKey: getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdUsersQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .groupLicenses(params2)
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdUsers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']
        >['users']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdUsersQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']
      >['users']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdUsersQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdUsers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']
        >['users']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdUsersQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']
      >['users']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdUsersQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdProductsQueryKey(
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

export function getAndroidenterpriseV1EnterprisesEnterpriseIdProductsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['products']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdProductsQueryKey>
  >({
    queryKey: getAndroidenterpriseV1EnterprisesEnterpriseIdProductsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .products.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidenterpriseV1EnterprisesEnterpriseIdProducts<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['products']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['products']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdProductsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidenterpriseV1EnterprisesEnterpriseIdProducts<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['products']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['products']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdProductsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdQueryKey(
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

export function getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdQueryKey>
  >({
    queryKey: getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .products(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdAppRestrictionsSchemaQueryKey(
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

export function getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdAppRestrictionsSchemaQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
        >['appRestrictionsSchema']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
    >['appRestrictionsSchema']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdAppRestrictionsSchemaQueryKey
    >
  >({
    queryKey:
      getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdAppRestrictionsSchemaQueryKey(
        params,
        params2,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .products(params2)
        .appRestrictionsSchema.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdAppRestrictionsSchema<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
        >['appRestrictionsSchema']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdAppRestrictionsSchemaQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
      >['appRestrictionsSchema']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdAppRestrictionsSchemaQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdAppRestrictionsSchema<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
        >['appRestrictionsSchema']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdAppRestrictionsSchemaQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
      >['appRestrictionsSchema']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdAppRestrictionsSchemaQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdApproveMutationKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/products/{productId}/approve',
    'POST',
  ] as const
}

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdApproveMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdApproveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .products(params2)
        .approve.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getPostAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdApproveMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdGenerateApprovalUrlMutationKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/products/{productId}/generateApprovalUrl',
    'POST',
  ] as const
}

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdGenerateApprovalUrlMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdGenerateApprovalUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .products(params2)
        .generateApprovalUrl.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getPostAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdGenerateApprovalUrlMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdManagedConfigurationsSettingsQueryKey(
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

export function getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdManagedConfigurationsSettingsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
        >['managedConfigurationsSettings']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
    >['managedConfigurationsSettings']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdManagedConfigurationsSettingsQueryKey
    >
  >({
    queryKey:
      getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdManagedConfigurationsSettingsQueryKey(
        params,
        params2,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .products(params2)
        .managedConfigurationsSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdManagedConfigurationsSettings<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
        >['managedConfigurationsSettings']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdManagedConfigurationsSettingsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
      >['managedConfigurationsSettings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdManagedConfigurationsSettingsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdManagedConfigurationsSettings<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
        >['managedConfigurationsSettings']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdManagedConfigurationsSettingsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
      >['managedConfigurationsSettings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdManagedConfigurationsSettingsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdPermissionsQueryKey(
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

export function getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdPermissionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
        >['permissions']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
    >['permissions']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdPermissionsQueryKey
    >
  >({
    queryKey: getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdPermissionsQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .products(params2)
        .permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdPermissions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
        >['permissions']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdPermissionsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
      >['permissions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdPermissionsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdPermissions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
        >['permissions']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdPermissionsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
      >['permissions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdPermissionsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdUnapproveMutationKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/products/{productId}/unapprove',
    'POST',
  ] as const
}

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdUnapproveMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdUnapproveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .products(params2)
        .unapprove.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getPostAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdUnapproveMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdSendTestPushNotificationMutationKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/sendTestPushNotification',
    'POST',
  ] as const
}

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdSendTestPushNotificationMutationOptions<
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
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.androidenterprise.v1.enterprises>[0]) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAndroidenterpriseV1EnterprisesEnterpriseIdSendTestPushNotificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .sendTestPushNotification.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getPostAndroidenterpriseV1EnterprisesEnterpriseIdSendTestPushNotificationMutationOptions<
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

export function getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountQueryKey(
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

export function getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccount']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccount']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccount']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountQueryKey>
  >({
    queryKey: getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .serviceAccount.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccount<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccount']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccount']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccount']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccount<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccount']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccount']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccount']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysQueryKey(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/serviceAccountKeys',
    params,
  ] as const
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysQueryKey>
  >({
    queryKey: getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .serviceAccountKeys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeys<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.androidenterprise.v1.enterprises
              >['serviceAccountKeys']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeys<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.androidenterprise.v1.enterprises
              >['serviceAccountKeys']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysMutationKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/serviceAccountKeys',
    'POST',
  ] as const
}

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.androidenterprise.v1.enterprises>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .serviceAccountKeys.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.androidenterprise.v1.enterprises
              >['serviceAccountKeys']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']['post']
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
    getPostAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysMutationOptions<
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

export function getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysKeyIdMutationKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/serviceAccountKeys/{keyId}',
    'DELETE',
  ] as const
}

export function getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysKeyIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .serviceAccountKeys(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysKeyIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutQueryKey(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/storeLayout',
    params,
  ] as const
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutQueryKey>
  >({
    queryKey: getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .storeLayout.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayout<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayout<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutMutationKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/storeLayout',
    'PUT',
  ] as const
}

export function getPutAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.androidenterprise.v1.enterprises>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .storeLayout.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayout<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['put']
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
    getPutAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutMutationOptions<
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

export function getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesQueryKey(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/storeLayout/pages',
    params,
  ] as const
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesQueryKey>
  >({
    queryKey: getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .storeLayout.pages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPages<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPages<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesMutationKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/storeLayout/pages',
    'POST',
  ] as const
}

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.androidenterprise.v1.enterprises>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .storeLayout.pages.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        {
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
    getPostAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesMutationOptions<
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

export function getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdQueryKey(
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

export function getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
    >['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdQueryKey>
  >({
    queryKey: getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .storeLayout.pages(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdMutationKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/storeLayout/pages/{pageId}',
    'PUT',
  ] as const
}

export function getPutAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .storeLayout.pages(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getPutAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdMutationKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/storeLayout/pages/{pageId}',
    'DELETE',
  ] as const
}

export function getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .storeLayout.pages(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersQueryKey(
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

export function getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
        >['clusters']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
    >['clusters']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersQueryKey
    >
  >({
    queryKey: getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .storeLayout.pages(params2)
        .clusters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClusters<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
        >['clusters']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
      >['clusters']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClusters<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
        >['clusters']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
      >['clusters']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersMutationKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/storeLayout/pages/{pageId}/clusters',
    'POST',
  ] as const
}

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .storeLayout.pages(params2)
        .clusters.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getPostAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdQueryKey(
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

export function getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdQueryOptions<
  TData = Extract<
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
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
      >['clusters']
    >['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdQueryKey
    >
  >({
    queryKey:
      getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .storeLayout.pages(params2)
        .clusters(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterId<
  TData = Extract<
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
        >['clusters']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterId<
  TData = Extract<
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
        >['clusters']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdMutationKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/storeLayout/pages/{pageId}/clusters/{clusterId}',
    'PUT',
  ] as const
}

export function getPutAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdMutationOptions<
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
  TOnMutateResult = unknown,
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
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .storeLayout.pages(params2)
        .clusters(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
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
    mutation?: Omit<
      UseMutationOptions<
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
    getPutAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdMutationKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/storeLayout/pages/{pageId}/clusters/{clusterId}',
    'DELETE',
  ] as const
}

export function getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdMutationOptions<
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
  TOnMutateResult = unknown,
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
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .storeLayout.pages(params2)
        .clusters(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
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
    mutation?: Omit<
      UseMutationOptions<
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
    getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdUnenrollMutationKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/unenroll',
    'POST',
  ] as const
}

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdUnenrollMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['unenroll']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.androidenterprise.v1.enterprises>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['unenroll']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['unenroll']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['unenroll']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAndroidenterpriseV1EnterprisesEnterpriseIdUnenrollMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .unenroll.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAndroidenterpriseV1EnterprisesEnterpriseIdUnenroll<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['unenroll']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['unenroll']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['unenroll']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['unenroll']['post']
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
  const mutationDefaults = getPostAndroidenterpriseV1EnterprisesEnterpriseIdUnenrollMutationOptions<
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

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersQueryKey(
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

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersQueryKey>
  >({
    queryKey: getAndroidenterpriseV1EnterprisesEnterpriseIdUsersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .users.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidenterpriseV1EnterprisesEnterpriseIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdUsersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidenterpriseV1EnterprisesEnterpriseIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdUsersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdUsersMutationKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users',
    'POST',
  ] as const
}

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdUsersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.androidenterprise.v1.enterprises>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAndroidenterpriseV1EnterprisesEnterpriseIdUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAndroidenterpriseV1EnterprisesEnterpriseIdUsers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['post']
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
  const mutationDefaults = getPostAndroidenterpriseV1EnterprisesEnterpriseIdUsersMutationOptions<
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

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdQueryKey(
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

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdQueryKey>
  >({
    queryKey: getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .users(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdMutationKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}',
    'PUT',
  ] as const
}

export function getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .users(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['put']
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
    getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdMutationKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}',
    'DELETE',
  ] as const
}

export function getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .users(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        {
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
    getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAuthenticationTokenMutationKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/authenticationToken',
    'POST',
  ] as const
}

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAuthenticationTokenMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAuthenticationTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .users(params2)
        .authenticationToken.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getPostAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAuthenticationTokenMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSetQueryKey(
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

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSetQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
        >['availableProductSet']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
    >['availableProductSet']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSetQueryKey
    >
  >({
    queryKey: getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSetQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .users(params2)
        .availableProductSet.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSet<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
        >['availableProductSet']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSetQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
      >['availableProductSet']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSetQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSet<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
        >['availableProductSet']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSetQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
      >['availableProductSet']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSetQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSetMutationKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/availableProductSet',
    'PUT',
  ] as const
}

export function getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSetMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .users(params2)
        .availableProductSet.put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSetMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDeviceAccessMutationKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/deviceAccess',
    'DELETE',
  ] as const
}

export function getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDeviceAccessMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDeviceAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .users(params2)
        .deviceAccess.delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDeviceAccessMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesQueryKey(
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

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
        >['devices']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
    >['devices']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesQueryKey>
  >({
    queryKey: getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .users(params2)
        .devices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevices<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
        >['devices']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
      >['devices']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevices<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
        >['devices']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
      >['devices']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdQueryKey(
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

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdQueryKey
    >
  >({
    queryKey: getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .users(params2)
        .devices(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdMutationKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices/{deviceId}',
    'PUT',
  ] as const
}

export function getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
  >[0],
) {
  return mutationOptions<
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
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .users(params2)
        .devices(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdForceReportUploadMutationKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices/{deviceId}/forceReportUpload',
    'POST',
  ] as const
}

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdForceReportUploadMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
  >[0],
) {
  return mutationOptions<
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
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
        >['forceReportUpload']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
        >['forceReportUpload']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdForceReportUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .users(params2)
        .devices(params3)
        .forceReportUpload.post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getPostAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdForceReportUploadMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsQueryKey(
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

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
        >['installs']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >['installs']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsQueryKey
    >
  >({
    queryKey:
      getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .users(params2)
        .devices(params3)
        .installs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstalls<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
        >['installs']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
      >['installs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstalls<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
        >['installs']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
      >['installs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdQueryKey(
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

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdQueryOptions<
  TData = Extract<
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
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
      >['installs']
    >['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdQueryKey
    >
  >({
    queryKey:
      getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .users(params2)
        .devices(params3)
        .installs(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallId<
  TData = Extract<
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
        >['installs']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallId<
  TData = Extract<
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
        >['installs']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdMutationKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices/{deviceId}/installs/{installId}',
    'PUT',
  ] as const
}

export function getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdMutationOptions<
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
  TOnMutateResult = unknown,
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
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .users(params2)
        .devices(params3)
        .installs(params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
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
    mutation?: Omit<
      UseMutationOptions<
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
    getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdMutationKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices/{deviceId}/installs/{installId}',
    'DELETE',
  ] as const
}

export function getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdMutationOptions<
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
  TOnMutateResult = unknown,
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
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .users(params2)
        .devices(params3)
        .installs(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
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
    mutation?: Omit<
      UseMutationOptions<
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
    getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceQueryKey(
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

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
        >['managedConfigurationsForDevice']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >['managedConfigurationsForDevice']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceQueryKey
    >
  >({
    queryKey:
      getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .users(params2)
        .devices(params3)
        .managedConfigurationsForDevice.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDevice<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
        >['managedConfigurationsForDevice']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
      >['managedConfigurationsForDevice']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDevice<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
        >['managedConfigurationsForDevice']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
      >['managedConfigurationsForDevice']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdQueryKey(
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

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdQueryOptions<
  TData = Extract<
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
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
      >['managedConfigurationsForDevice']
    >['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdQueryKey
    >
  >({
    queryKey:
      getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .users(params2)
        .devices(params3)
        .managedConfigurationsForDevice(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceId<
  TData = Extract<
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
        >['managedConfigurationsForDevice']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceId<
  TData = Extract<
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
        >['managedConfigurationsForDevice']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdMutationKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices/{deviceId}/managedConfigurationsForDevice/{managedConfigurationForDeviceId}',
    'PUT',
  ] as const
}

export function getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdMutationOptions<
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
  TOnMutateResult = unknown,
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
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .users(params2)
        .devices(params3)
        .managedConfigurationsForDevice(params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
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
    mutation?: Omit<
      UseMutationOptions<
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
    getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdMutationKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices/{deviceId}/managedConfigurationsForDevice/{managedConfigurationForDeviceId}',
    'DELETE',
  ] as const
}

export function getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdMutationOptions<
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
  TOnMutateResult = unknown,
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
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .users(params2)
        .devices(params3)
        .managedConfigurationsForDevice(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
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
    mutation?: Omit<
      UseMutationOptions<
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
    getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdStateQueryKey(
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

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdStateQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
        >['state']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >['state']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdStateQueryKey
    >
  >({
    queryKey: getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdStateQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .users(params2)
        .devices(params3)
        .state.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdState<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
        >['state']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdStateQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
      >['state']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdStateQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdState<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
        >['state']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdStateQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
      >['state']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdStateQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdStateMutationKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices/{deviceId}/state',
    'PUT',
  ] as const
}

export function getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdStateMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
  >[0],
) {
  return mutationOptions<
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
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
        >['state']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
        >['state']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .users(params2)
        .devices(params3)
        .state.put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdStateMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsQueryKey(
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

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
        >['entitlements']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
    >['entitlements']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsQueryKey>
  >({
    queryKey: getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .users(params2)
        .entitlements.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlements<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
        >['entitlements']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
      >['entitlements']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlements<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
        >['entitlements']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
      >['entitlements']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdQueryKey(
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

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdQueryOptions<
  TData = Extract<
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
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
      >['entitlements']
    >['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdQueryKey
    >
  >({
    queryKey:
      getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .users(params2)
        .entitlements(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementId<
  TData = Extract<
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
        >['entitlements']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementId<
  TData = Extract<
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
        >['entitlements']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdMutationKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/entitlements/{entitlementId}',
    'PUT',
  ] as const
}

export function getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['entitlements']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .users(params2)
        .entitlements(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['entitlements']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdMutationKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/entitlements/{entitlementId}',
    'DELETE',
  ] as const
}

export function getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['entitlements']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .users(params2)
        .entitlements(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['entitlements']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserQueryKey(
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

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
        >['managedConfigurationsForUser']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
    >['managedConfigurationsForUser']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserQueryKey
    >
  >({
    queryKey:
      getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserQueryKey(
        params,
        params2,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .users(params2)
        .managedConfigurationsForUser.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUser<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
        >['managedConfigurationsForUser']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
      >['managedConfigurationsForUser']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUser<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
        >['managedConfigurationsForUser']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
      >['managedConfigurationsForUser']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdQueryKey(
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

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdQueryOptions<
  TData = Extract<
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
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
      >['managedConfigurationsForUser']
    >['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<
      typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdQueryKey
    >
  >({
    queryKey:
      getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .users(params2)
        .managedConfigurationsForUser(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserId<
  TData = Extract<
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
        >['managedConfigurationsForUser']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserId<
  TData = Extract<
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<
          typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
        >['managedConfigurationsForUser']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdMutationKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/managedConfigurationsForUser/{managedConfigurationForUserId}',
    'PUT',
  ] as const
}

export function getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
    >['managedConfigurationsForUser']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .users(params2)
        .managedConfigurationsForUser(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
    >['managedConfigurationsForUser']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getPutAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdMutationKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/managedConfigurationsForUser/{managedConfigurationForUserId}',
    'DELETE',
  ] as const
}

export function getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdMutationOptions<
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
    >['managedConfigurationsForUser']
  >[0],
) {
  return mutationOptions<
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
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .users(params2)
        .managedConfigurationsForUser(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
    >['managedConfigurationsForUser']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsQueryKey(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/webApps',
    params,
  ] as const
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsQueryKey>
  >({
    queryKey: getAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .webApps.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidenterpriseV1EnterprisesEnterpriseIdWebApps<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidenterpriseV1EnterprisesEnterpriseIdWebApps<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsMutationKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/webApps',
    'POST',
  ] as const
}

export function getPostAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.androidenterprise.v1.enterprises>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .webApps.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAndroidenterpriseV1EnterprisesEnterpriseIdWebApps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']['post']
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
  const mutationDefaults = getPostAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsMutationOptions<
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

export function getAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdQueryKey(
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

export function getAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdQueryKey>
  >({
    queryKey: getAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .webApps(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdMutationKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/webApps/{webAppId}',
    'PUT',
  ] as const
}

export function getPutAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .webApps(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>['put']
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
    getPutAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdMutationKey() {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/webApps/{webAppId}',
    'DELETE',
  ] as const
}

export function getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>[0],
) {
  return mutationOptions<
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
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(params)
        .webApps(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidenterprise.v1.enterprises>[0],
  params2: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getDeleteAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAndroidenterpriseV1PermissionsPermissionIdQueryKey(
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

export function getAndroidenterpriseV1PermissionsPermissionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.androidenterprise.v1.permissions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.androidenterprise.v1.permissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.permissions>[0],
  options?: Parameters<ReturnType<typeof client.androidenterprise.v1.permissions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.androidenterprise.v1.permissions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAndroidenterpriseV1PermissionsPermissionIdQueryKey>
  >({
    queryKey: getAndroidenterpriseV1PermissionsPermissionIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidenterprise.v1
        .permissions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidenterpriseV1PermissionsPermissionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.androidenterprise.v1.permissions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.androidenterprise.v1.permissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.permissions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.androidenterprise.v1.permissions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidenterpriseV1PermissionsPermissionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.androidenterprise.v1.permissions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidenterpriseV1PermissionsPermissionIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidenterpriseV1PermissionsPermissionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.androidenterprise.v1.permissions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.androidenterprise.v1.permissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidenterprise.v1.permissions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.androidenterprise.v1.permissions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidenterpriseV1PermissionsPermissionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.androidenterprise.v1.permissions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidenterpriseV1PermissionsPermissionIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
