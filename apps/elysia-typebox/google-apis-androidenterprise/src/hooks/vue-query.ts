import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getAndroidenterpriseV1EnterprisesQueryOptions(
  options: Parameters<typeof client.androidenterprise.v1.enterprises.get>[0],
) {
  return {
    queryKey: getAndroidenterpriseV1EnterprisesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.androidenterprise.v1.enterprises.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.androidenterprise.v1.enterprises.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.androidenterprise.v1.enterprises.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAndroidenterpriseV1EnterprisesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getAndroidenterpriseV1EnterprisesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.androidenterprise.v1.enterprises.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}',
    toValue(params),
  ] as const
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  options?: Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['get']>[0],
) {
  return {
    queryKey: computed(() => getAndroidenterpriseV1EnterprisesEnterpriseIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getAndroidenterpriseV1EnterprisesEnterpriseIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>) {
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
        .enterprises(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['account']['put']
              >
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>) {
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
        .enterprises(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>) {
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
        .enterprises(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/groupLicenses',
    toValue(params),
  ] as const
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  options?: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(toValue(params))
        .groupLicenses.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(toValue(params))
          .groupLicenses.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']>[0]
  >,
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/groupLicenses/{groupLicenseId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(toValue(params))
        .groupLicenses(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(toValue(params))
          .groupLicenses(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdUsersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']>[0]
  >,
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/groupLicenses/{groupLicenseId}/users',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdUsersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']
    >['users']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdUsersQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(toValue(params))
        .groupLicenses(toValue(params2))
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['groupLicenses']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdUsersQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAndroidenterpriseV1EnterprisesEnterpriseIdGroupLicensesGroupLicenseIdUsersQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(toValue(params))
          .groupLicenses(toValue(params2))
          .users.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdProductsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  options?: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['products']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/products',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdProductsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  options?: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['products']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAndroidenterpriseV1EnterprisesEnterpriseIdProductsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(toValue(params))
        .products.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['products']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdProductsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAndroidenterpriseV1EnterprisesEnterpriseIdProductsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(toValue(params))
          .products.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/products/{productId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(toValue(params))
        .products(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(toValue(params))
          .products(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdAppRestrictionsSchemaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdAppRestrictionsSchemaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
    >['appRestrictionsSchema']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdAppRestrictionsSchemaQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(toValue(params))
        .products(toValue(params2))
        .appRestrictionsSchema.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdAppRestrictionsSchemaQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdAppRestrictionsSchemaQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(toValue(params))
          .products(toValue(params2))
          .appRestrictionsSchema.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>[0]
  >,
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
        .enterprises(toValue(params))
        .products(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>[0]
  >,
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
        .enterprises(toValue(params))
        .products(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>[0]
  >,
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/products/{productId}/managedConfigurationsSettings',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdManagedConfigurationsSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
    >['managedConfigurationsSettings']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdManagedConfigurationsSettingsQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(toValue(params))
        .products(toValue(params2))
        .managedConfigurationsSettings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdManagedConfigurationsSettingsQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdManagedConfigurationsSettingsQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(toValue(params))
          .products(toValue(params2))
          .managedConfigurationsSettings.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdPermissionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>[0]
  >,
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/products/{productId}/permissions',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdPermissionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['products']
    >['permissions']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdPermissionsQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(toValue(params))
        .products(toValue(params2))
        .permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdPermissionsQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAndroidenterpriseV1EnterprisesEnterpriseIdProductsProductIdPermissionsQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(toValue(params))
          .products(toValue(params2))
          .permissions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>[0]
  >,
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
        .enterprises(toValue(params))
        .products(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['products']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>) {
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
        .enterprises(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  options?: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccount']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/serviceAccount',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  options?: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccount']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(toValue(params))
        .serviceAccount.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccount']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(toValue(params))
          .serviceAccount.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/serviceAccountKeys',
    toValue(params),
  ] as const
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  options?: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(toValue(params))
        .serviceAccountKeys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAndroidenterpriseV1EnterprisesEnterpriseIdServiceAccountKeysQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(toValue(params))
          .serviceAccountKeys.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>) {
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
        .enterprises(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
              ReturnType<
                typeof client.androidenterprise.v1.enterprises
              >['serviceAccountKeys']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.androidenterprise.v1.enterprises
              >['serviceAccountKeys']['post']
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']>[0]
  >,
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
        .enterprises(toValue(params))
        .serviceAccountKeys(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['serviceAccountKeys']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/storeLayout',
    toValue(params),
  ] as const
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  options?: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(toValue(params))
        .storeLayout.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(toValue(params))
          .storeLayout.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>) {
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
        .enterprises(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/storeLayout/pages',
    toValue(params),
  ] as const
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  options?: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(toValue(params))
        .storeLayout.pages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(toValue(params))
          .storeLayout.pages.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>) {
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
        .enterprises(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
    >[0]
  >,
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/storeLayout/pages/{pageId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(toValue(params))
        .storeLayout.pages(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(toValue(params))
          .storeLayout.pages(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
    >[0]
  >,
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
        .enterprises(toValue(params))
        .storeLayout.pages(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
    >[0]
  >,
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
        .enterprises(toValue(params))
        .storeLayout.pages(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
    >[0]
  >,
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/storeLayout/pages/{pageId}/clusters',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
    >['clusters']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(toValue(params))
        .storeLayout.pages(toValue(params2))
        .clusters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(toValue(params))
          .storeLayout.pages(toValue(params2))
          .clusters.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
    >[0]
  >,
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
        .enterprises(toValue(params))
        .storeLayout.pages(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
    >[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
      >['clusters']
    >[0]
  >,
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/storeLayout/pages/{pageId}/clusters/{clusterId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
    >[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
      >['clusters']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
      >['clusters']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(toValue(params))
        .storeLayout.pages(toValue(params2))
        .clusters(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
    >[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
      >['clusters']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      typeof client.androidenterprise.v1.enterprises
                    >['storeLayout']['pages']
                  >['clusters']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      typeof client.androidenterprise.v1.enterprises
                    >['storeLayout']['pages']
                  >['clusters']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAndroidenterpriseV1EnterprisesEnterpriseIdStoreLayoutPagesPageIdClustersClusterIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(toValue(params))
          .storeLayout.pages(toValue(params2))
          .clusters(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
    >[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
      >['clusters']
    >[0]
  >,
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
        .enterprises(toValue(params))
        .storeLayout.pages(toValue(params2))
        .clusters(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
    >[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
      >['clusters']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      typeof client.androidenterprise.v1.enterprises
                    >['storeLayout']['pages']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
    >[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
      >['clusters']
    >[0]
  >,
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
        .enterprises(toValue(params))
        .storeLayout.pages(toValue(params2))
        .clusters(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
    >[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['storeLayout']['pages']
      >['clusters']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      typeof client.androidenterprise.v1.enterprises
                    >['storeLayout']['pages']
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>) {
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
        .enterprises(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  options: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  options: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAndroidenterpriseV1EnterprisesEnterpriseIdUsersQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(toValue(params))
        .users.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAndroidenterpriseV1EnterprisesEnterpriseIdUsersQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(toValue(params))
          .users.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>) {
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
        .enterprises(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['users']['post']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(toValue(params))
        .users(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(toValue(params))
          .users(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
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
        .enterprises(toValue(params))
        .users(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
                >['put']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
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
        .enterprises(toValue(params))
        .users(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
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
        .enterprises(toValue(params))
        .users(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/availableProductSet',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSetQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
    >['availableProductSet']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSetQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(toValue(params))
        .users(toValue(params2))
        .availableProductSet.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSetQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdAvailableProductSetQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(toValue(params))
          .users(toValue(params2))
          .availableProductSet.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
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
        .enterprises(toValue(params))
        .users(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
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
        .enterprises(toValue(params))
        .users(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
    >['devices']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(toValue(params))
        .users(toValue(params2))
        .devices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(toValue(params))
          .users(toValue(params2))
          .devices.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >[0]
  >,
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices/{deviceId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(toValue(params))
        .users(toValue(params2))
        .devices(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(toValue(params))
          .users(toValue(params2))
          .devices(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >[0]
  >,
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
        .enterprises(toValue(params))
        .users(toValue(params2))
        .devices(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >[0]
  >,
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
        .enterprises(toValue(params))
        .users(toValue(params2))
        .devices(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >[0]
  >,
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices/{deviceId}/installs',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >['installs']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(toValue(params))
        .users(toValue(params2))
        .devices(toValue(params3))
        .installs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(toValue(params))
          .users(toValue(params2))
          .devices(toValue(params3))
          .installs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
      >['installs']
    >[0]
  >,
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices/{deviceId}/installs/{installId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
      >['installs']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
      >['installs']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(toValue(params))
        .users(toValue(params2))
        .devices(toValue(params3))
        .installs(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
      >['installs']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdInstallsInstallIdQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(toValue(params))
          .users(toValue(params2))
          .devices(toValue(params3))
          .installs(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
      >['installs']
    >[0]
  >,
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
        .enterprises(toValue(params))
        .users(toValue(params2))
        .devices(toValue(params3))
        .installs(toValue(params4))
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
      >['installs']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
      >['installs']
    >[0]
  >,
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
        .enterprises(toValue(params))
        .users(toValue(params2))
        .devices(toValue(params3))
        .installs(toValue(params4))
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
      >['installs']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >[0]
  >,
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices/{deviceId}/managedConfigurationsForDevice',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >['managedConfigurationsForDevice']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(toValue(params))
        .users(toValue(params2))
        .devices(toValue(params3))
        .managedConfigurationsForDevice.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(toValue(params))
          .users(toValue(params2))
          .devices(toValue(params3))
          .managedConfigurationsForDevice.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
      >['managedConfigurationsForDevice']
    >[0]
  >,
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices/{deviceId}/managedConfigurationsForDevice/{managedConfigurationForDeviceId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
      >['managedConfigurationsForDevice']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
      >['managedConfigurationsForDevice']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(toValue(params))
        .users(toValue(params2))
        .devices(toValue(params3))
        .managedConfigurationsForDevice(toValue(params4))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
      >['managedConfigurationsForDevice']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdManagedConfigurationsForDeviceManagedConfigurationForDeviceIdQueryKey(
          params,
          params2,
          params3,
          params4,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(toValue(params))
          .users(toValue(params2))
          .devices(toValue(params3))
          .managedConfigurationsForDevice(toValue(params4))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
      >['managedConfigurationsForDevice']
    >[0]
  >,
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
        .enterprises(toValue(params))
        .users(toValue(params2))
        .devices(toValue(params3))
        .managedConfigurationsForDevice(toValue(params4))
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
      >['managedConfigurationsForDevice']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
      >['managedConfigurationsForDevice']
    >[0]
  >,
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
        .enterprises(toValue(params))
        .users(toValue(params2))
        .devices(toValue(params3))
        .managedConfigurationsForDevice(toValue(params4))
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >[0]
  >,
  params4: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
      >['managedConfigurationsForDevice']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >[0]
  >,
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/devices/{deviceId}/state',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdStateQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >['state']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdStateQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(toValue(params))
        .users(toValue(params2))
        .devices(toValue(params3))
        .state.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdStateQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdDevicesDeviceIdStateQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(toValue(params))
          .users(toValue(params2))
          .devices(toValue(params3))
          .state.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >[0]
  >,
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
        .enterprises(toValue(params))
        .users(toValue(params2))
        .devices(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>['devices']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/entitlements',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
    >['entitlements']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(toValue(params))
        .users(toValue(params2))
        .entitlements.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(toValue(params))
          .users(toValue(params2))
          .entitlements.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
      >['entitlements']
    >[0]
  >,
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/entitlements/{entitlementId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
      >['entitlements']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
      >['entitlements']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(toValue(params))
        .users(toValue(params2))
        .entitlements(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
      >['entitlements']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdEntitlementsEntitlementIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(toValue(params))
          .users(toValue(params2))
          .entitlements(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
      >['entitlements']
    >[0]
  >,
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
        .enterprises(toValue(params))
        .users(toValue(params2))
        .entitlements(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
      >['entitlements']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
      >['entitlements']
    >[0]
  >,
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
        .enterprises(toValue(params))
        .users(toValue(params2))
        .entitlements(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
      >['entitlements']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/managedConfigurationsForUser',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
    >['managedConfigurationsForUser']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserQueryKey(
        params,
        params2,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(toValue(params))
        .users(toValue(params2))
        .managedConfigurationsForUser.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserQueryKey(
          params,
          params2,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(toValue(params))
          .users(toValue(params2))
          .managedConfigurationsForUser.get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
      >['managedConfigurationsForUser']
    >[0]
  >,
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/users/{userId}/managedConfigurationsForUser/{managedConfigurationForUserId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
      >['managedConfigurationsForUser']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
      >['managedConfigurationsForUser']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(toValue(params))
        .users(toValue(params2))
        .managedConfigurationsForUser(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
      >['managedConfigurationsForUser']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAndroidenterpriseV1EnterprisesEnterpriseIdUsersUserIdManagedConfigurationsForUserManagedConfigurationForUserIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(toValue(params))
          .users(toValue(params2))
          .managedConfigurationsForUser(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
      >['managedConfigurationsForUser']
    >[0]
  >,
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
        .enterprises(toValue(params))
        .users(toValue(params2))
        .managedConfigurationsForUser(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
      >['managedConfigurationsForUser']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
      >['managedConfigurationsForUser']
    >[0]
  >,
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
        .enterprises(toValue(params))
        .users(toValue(params2))
        .managedConfigurationsForUser(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['users']>[0]
  >,
  params3: MaybeRefOrGetter<
    Parameters<
      ReturnType<
        ReturnType<typeof client.androidenterprise.v1.enterprises>['users']
      >['managedConfigurationsForUser']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/webApps',
    toValue(params),
  ] as const
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  options?: Parameters<
    ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(toValue(params))
        .webApps.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(toValue(params))
          .webApps.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>) {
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
        .enterprises(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>[0]
  >,
) {
  return [
    'androidenterprise',
    '/androidenterprise/v1/enterprises/{enterpriseId}/webApps/{webAppId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.androidenterprise.v1
        .enterprises(toValue(params))
        .webApps(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAndroidenterpriseV1EnterprisesEnterpriseIdWebAppsWebAppIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.androidenterprise.v1
          .enterprises(toValue(params))
          .webApps(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>[0]
  >,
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
        .enterprises(toValue(params))
        .webApps(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']
              >['put']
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>[0]
  >,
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
        .enterprises(toValue(params))
        .webApps(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.enterprises>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.androidenterprise.v1.enterprises>['webApps']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.permissions>[0]>,
  options?: Parameters<ReturnType<typeof client.androidenterprise.v1.permissions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'androidenterprise',
    '/androidenterprise/v1/permissions/{permissionId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAndroidenterpriseV1PermissionsPermissionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.permissions>[0]>,
  options?: Parameters<ReturnType<typeof client.androidenterprise.v1.permissions>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getAndroidenterpriseV1PermissionsPermissionIdQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.androidenterprise.v1
        .permissions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.androidenterprise.v1.permissions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.androidenterprise.v1.permissions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.androidenterprise.v1.permissions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAndroidenterpriseV1PermissionsPermissionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getAndroidenterpriseV1PermissionsPermissionIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.androidenterprise.v1
          .permissions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
