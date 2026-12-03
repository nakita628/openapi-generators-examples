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

export function getAccountKey() {
  return ['account'] as const
}

export function getApiKey() {
  return ['api'] as const
}

export function getGoKey() {
  return ['go'] as const
}

export function getLoginKey() {
  return ['login'] as const
}

export function getWhoisKey() {
  return ['whois'] as const
}

export function getPutAccountPasswordMutationKey() {
  return ['account', '/account/password', 'PUT'] as const
}

export function getPutAccountPasswordMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.password.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.password.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.password.put>[0]
      options?: Parameters<typeof client.account.password.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.password.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountPassword<
  TError = Exclude<Awaited<ReturnType<typeof client.account.password.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.account.password.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.account.password.put>[0]
            options?: Parameters<typeof client.account.password.put>[1]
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
  const mutationDefaults = getPutAccountPasswordMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccountPasswordMutationKey() {
  return ['account', '/account/password', 'POST'] as const
}

export function getPostAccountPasswordMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.password.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.password.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.password.post>[0]
      options?: Parameters<typeof client.account.password.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.password.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountPassword<
  TError = Exclude<Awaited<ReturnType<typeof client.account.password.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.password.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.account.password.post>[0]
            options?: Parameters<typeof client.account.password.post>[1]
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
  const mutationDefaults = getPostAccountPasswordMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutAccountRegistrationMutationKey() {
  return ['account', '/account/registration', 'PUT'] as const
}

export function getPutAccountRegistrationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.registration.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.registration.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.registration.put>[0]
      options?: Parameters<typeof client.account.registration.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAccountRegistrationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.registration.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAccountRegistration<
  TError = Exclude<Awaited<ReturnType<typeof client.account.registration.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.registration.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.account.registration.put>[0]
            options?: Parameters<typeof client.account.registration.put>[1]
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
  const mutationDefaults = getPutAccountRegistrationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccountRegistrationMutationKey() {
  return ['account', '/account/registration', 'POST'] as const
}

export function getPostAccountRegistrationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.registration.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.registration.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.registration.post>[0]
      options?: Parameters<typeof client.account.registration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountRegistrationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.registration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountRegistration<
  TError = Exclude<Awaited<ReturnType<typeof client.account.registration.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.registration.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.account.registration.post>[0]
            options?: Parameters<typeof client.account.registration.post>[1]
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
  const mutationDefaults = getPostAccountRegistrationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAccountVerificationMutationKey() {
  return ['account', '/account/verification', 'POST'] as const
}

export function getPostAccountVerificationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.account.verification.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.account.verification.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.account.verification.post>[0]
      options?: Parameters<typeof client.account.verification.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAccountVerificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.account.verification.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAccountVerification<
  TError = Exclude<Awaited<ReturnType<typeof client.account.verification.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.account.verification.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.account.verification.post>[0]
            options?: Parameters<typeof client.account.verification.post>[1]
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
  const mutationDefaults = getPostAccountVerificationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ApikeysQueryKey(options?: Parameters<typeof client.api.v1.apikeys.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/apikeys', keyArgs] as const
}

export function getApiV1ApikeysQueryOptions(
  options?: Parameters<typeof client.api.v1.apikeys.get>[0],
) {
  return {
    queryKey: getApiV1ApikeysQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.apikeys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Apikeys<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.apikeys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.apikeys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.apikeys.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.apikeys.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1ApikeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.apikeys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ApikeysQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.apikeys.get({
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

export function getPostApiV1ApikeysMutationKey() {
  return ['api', '/api/v1/apikeys', 'POST'] as const
}

export function getPostApiV1ApikeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.apikeys.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.apikeys.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.apikeys.post>[0]
      options?: Parameters<typeof client.api.v1.apikeys.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ApikeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.apikeys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Apikeys<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.apikeys.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.apikeys.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.apikeys.post>[0]
            options?: Parameters<typeof client.api.v1.apikeys.post>[1]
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
  const mutationDefaults = getPostApiV1ApikeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ApikeysPrivilegesQueryKey(
  options?: Parameters<typeof client.api.v1.apikeys.privileges.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/apikeys/privileges', keyArgs] as const
}

export function getApiV1ApikeysPrivilegesQueryOptions(
  options?: Parameters<typeof client.api.v1.apikeys.privileges.get>[0],
) {
  return {
    queryKey: getApiV1ApikeysPrivilegesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.apikeys.privileges.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ApikeysPrivileges<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.apikeys.privileges.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.apikeys.privileges.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.apikeys.privileges.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.apikeys.privileges.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ApikeysPrivilegesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.apikeys.privileges.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ApikeysPrivilegesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.apikeys.privileges.get({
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

export function getApiV1ApikeysKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.apikeys>[0]>,
) {
  return ['api', '/api/v1/apikeys/{key}', toValue(params)] as const
}

export function getApiV1ApikeysKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.apikeys>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.apikeys>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ApikeysKeyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .apikeys(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ApikeysKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.apikeys>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ApikeysKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.apikeys>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1ApikeysKeyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .apikeys(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1ApikeysKeyMutationKey() {
  return ['api', '/api/v1/apikeys/{key}', 'PUT'] as const
}

export function getPutApiV1ApikeysKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.apikeys>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.apikeys>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.apikeys>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ApikeysKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.apikeys(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1ApikeysKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.apikeys>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.apikeys>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.apikeys>['put']>[1]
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
  const mutationDefaults = getPutApiV1ApikeysKeyMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1ApikeysKeyMutationKey() {
  return ['api', '/api/v1/apikeys/{key}', 'DELETE'] as const
}

export function getDeleteApiV1ApikeysKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.apikeys>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.apikeys>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.apikeys>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ApikeysKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.apikeys(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1ApikeysKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.apikeys>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.apikeys>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.apikeys>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1ApikeysKeyMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ApikeysKeyPrivilegesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.apikeys>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.apikeys>['privileges']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/apikeys/{key}/privileges', toValue(params), keyArgs] as const
}

export function getApiV1ApikeysKeyPrivilegesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.apikeys>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.apikeys>['privileges']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ApikeysKeyPrivilegesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .apikeys(toValue(params))
        .privileges.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ApikeysKeyPrivileges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.apikeys>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ApikeysKeyPrivilegesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.apikeys>['privileges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1ApikeysKeyPrivilegesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .apikeys(toValue(params))
          .privileges.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1ApikeysKeyPrivilegesMutationKey() {
  return ['api', '/api/v1/apikeys/{key}/privileges', 'POST'] as const
}

export function getPostApiV1ApikeysKeyPrivilegesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.apikeys>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.apikeys>['privileges']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.apikeys>['privileges']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ApikeysKeyPrivilegesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .apikeys(toValue(params))
        .privileges.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ApikeysKeyPrivileges<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.apikeys>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.apikeys>['privileges']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.apikeys>['privileges']['post']>[1]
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
  const mutationDefaults = getPostApiV1ApikeysKeyPrivilegesMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1ApikeysKeyPrivilegesMutationKey() {
  return ['api', '/api/v1/apikeys/{key}/privileges', 'DELETE'] as const
}

export function getDeleteApiV1ApikeysKeyPrivilegesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.apikeys>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.apikeys>['privileges']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.apikeys>['privileges']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ApikeysKeyPrivilegesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .apikeys(toValue(params))
        .privileges.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1ApikeysKeyPrivileges<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.apikeys>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.apikeys>['privileges']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.apikeys>['privileges']['delete']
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
  const mutationDefaults = getDeleteApiV1ApikeysKeyPrivilegesMutationOptions<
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

export function getApiV1ApikeysKeyPrivilegesPrivilegeId4nsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.apikeys>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.apikeys>['privileges']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/apikeys/{key}/privileges/{privilege}/id4ns',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV1ApikeysKeyPrivilegesPrivilegeId4nsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.apikeys>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.apikeys>['privileges']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1ApikeysKeyPrivilegesPrivilegeId4nsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .apikeys(toValue(params))
        .privileges(toValue(params2))
        .id4ns.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ApikeysKeyPrivilegesPrivilegeId4ns<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.apikeys>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.apikeys>['privileges']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ApikeysKeyPrivilegesPrivilegeId4nsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1ApikeysKeyPrivilegesPrivilegeId4nsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .apikeys(toValue(params))
          .privileges(toValue(params2))
          .id4ns.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1ApikeysKeyPrivilegesPrivilegeId4nsMutationKey() {
  return ['api', '/api/v1/apikeys/{key}/privileges/{privilege}/id4ns', 'POST'] as const
}

export function getPostApiV1ApikeysKeyPrivilegesPrivilegeId4nsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.apikeys>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.apikeys>['privileges']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ApikeysKeyPrivilegesPrivilegeId4nsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .apikeys(toValue(params))
        .privileges(toValue(params2))
        .id4ns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ApikeysKeyPrivilegesPrivilegeId4ns<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.apikeys>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.apikeys>['privileges']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['post']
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
  const mutationDefaults = getPostApiV1ApikeysKeyPrivilegesPrivilegeId4nsMutationOptions<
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

export function getDeleteApiV1ApikeysKeyPrivilegesPrivilegeId4nsMutationKey() {
  return ['api', '/api/v1/apikeys/{key}/privileges/{privilege}/id4ns', 'DELETE'] as const
}

export function getDeleteApiV1ApikeysKeyPrivilegesPrivilegeId4nsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.apikeys>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.apikeys>['privileges']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ApikeysKeyPrivilegesPrivilegeId4nsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .apikeys(toValue(params))
        .privileges(toValue(params2))
        .id4ns.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1ApikeysKeyPrivilegesPrivilegeId4ns<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.apikeys>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.apikeys>['privileges']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.apikeys>['privileges']
                >['id4ns']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.apikeys>['privileges']>['id4ns']['delete']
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
  const mutationDefaults = getDeleteApiV1ApikeysKeyPrivilegesPrivilegeId4nsMutationOptions<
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

export function getApiV1BillingOrganizationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.billing>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/billing/{organizationId}', toValue(params), keyArgs] as const
}

export function getApiV1BillingOrganizationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.billing>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1BillingOrganizationIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .billing(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1BillingOrganizationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.billing>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.billing>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.billing>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.billing>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1BillingOrganizationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.billing>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1BillingOrganizationIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .billing(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1BillingOrganizationIdPositionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.billing>['positions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/billing/{organizationId}/positions', toValue(params), keyArgs] as const
}

export function getApiV1BillingOrganizationIdPositionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.billing>['positions']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1BillingOrganizationIdPositionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .billing(toValue(params))
        .positions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1BillingOrganizationIdPositions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.billing>['positions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.billing>['positions']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.billing>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.billing>['positions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.billing>['positions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1BillingOrganizationIdPositionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.billing>['positions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1BillingOrganizationIdPositionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .billing(toValue(params))
          .positions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1ChangelogOrganizationOrganizationIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.changelog.organization>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.changelog.organization>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/changelog/organization/{organizationId}/',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiV1ChangelogOrganizationOrganizationIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.changelog.organization>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.changelog.organization>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1ChangelogOrganizationOrganizationIdIndexQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.changelog
        .organization(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ChangelogOrganizationOrganizationIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.changelog.organization>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.changelog.organization>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.changelog.organization>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.changelog.organization>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.changelog.organization>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ChangelogOrganizationOrganizationIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.changelog.organization>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1ChangelogOrganizationOrganizationIdIndexQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.changelog
          .organization(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1CollectionsMutationKey() {
  return ['api', '/api/v1/collections', 'POST'] as const
}

export function getPostApiV1CollectionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.collections.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.collections.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.collections.post>[0]
      options?: Parameters<typeof client.api.v1.collections.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CollectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.collections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Collections<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.collections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.collections.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.collections.post>[0]
            options?: Parameters<typeof client.api.v1.collections.post>[1]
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
  const mutationDefaults = getPostApiV1CollectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1CollectionsId4nQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.collections>[0]>,
) {
  return ['api', '/api/v1/collections/{id4n}', toValue(params)] as const
}

export function getApiV1CollectionsId4nQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.collections>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1CollectionsId4nQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .collections(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CollectionsId4n<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.collections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CollectionsId4nQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.collections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1CollectionsId4nQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .collections(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiV1CollectionsId4nMutationKey() {
  return ['api', '/api/v1/collections/{id4n}', 'DELETE'] as const
}

export function getDeleteApiV1CollectionsId4nMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.collections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.collections>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.collections>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1CollectionsId4nMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.collections(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1CollectionsId4n<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.collections>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.collections>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1CollectionsId4nMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchApiV1CollectionsId4nMutationKey() {
  return ['api', '/api/v1/collections/{id4n}', 'PATCH'] as const
}

export function getPatchApiV1CollectionsId4nMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.collections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.collections>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.collections>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1CollectionsId4nMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.collections(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1CollectionsId4n<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.collections>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.collections>['patch']>[1]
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
  const mutationDefaults = getPatchApiV1CollectionsId4nMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1CollectionsId4nElementsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.collections>['elements']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/collections/{id4n}/elements', toValue(params), keyArgs] as const
}

export function getApiV1CollectionsId4nElementsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.collections>['elements']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1CollectionsId4nElementsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .collections(toValue(params))
        .elements.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CollectionsId4nElements<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['elements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['elements']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.collections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['elements']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['elements']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CollectionsId4nElementsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.collections>['elements']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1CollectionsId4nElementsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .collections(toValue(params))
          .elements.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1CollectionsId4nElementsMutationKey() {
  return ['api', '/api/v1/collections/{id4n}/elements', 'POST'] as const
}

export function getPostApiV1CollectionsId4nElementsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['elements']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.collections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['elements']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.collections>['elements']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.collections>['elements']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CollectionsId4nElementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .collections(toValue(params))
        .elements.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1CollectionsId4nElements<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['elements']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['elements']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.collections>['elements']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.collections>['elements']['post']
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
  const mutationDefaults = getPostApiV1CollectionsId4nElementsMutationOptions<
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

export function getDeleteApiV1CollectionsId4nElementsMutationKey() {
  return ['api', '/api/v1/collections/{id4n}/elements', 'DELETE'] as const
}

export function getDeleteApiV1CollectionsId4nElementsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.collections>['elements']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.collections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['elements']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.collections>['elements']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.collections>['elements']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1CollectionsId4nElementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .collections(toValue(params))
        .elements.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1CollectionsId4nElements<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.collections>['elements']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.collections>['elements']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.collections>['elements']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.collections>['elements']['delete']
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
  const mutationDefaults = getDeleteApiV1CollectionsId4nElementsMutationOptions<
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

export function getApiV1CountriesQueryKey(
  options?: Parameters<typeof client.api.v1.countries.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/countries', keyArgs] as const
}

export function getApiV1CountriesQueryOptions(
  options?: Parameters<typeof client.api.v1.countries.get>[0],
) {
  return {
    queryKey: getApiV1CountriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.countries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Countries<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.countries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.countries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.countries.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.countries.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1CountriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.countries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1CountriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.countries.get({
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

export function getApiV1DocumentsId4nQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.documents>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.documents>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/documents/{id4n}', toValue(params), keyArgs] as const
}

export function getApiV1DocumentsId4nQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.documents>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.documents>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1DocumentsId4nQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .documents(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1DocumentsId4n<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.documents>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1DocumentsId4nQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.documents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1DocumentsId4nQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .documents(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1DocumentsId4nOrganizationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.documents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.documents>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/documents/{id4n}/{organizationId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV1DocumentsId4nOrganizationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.documents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.documents>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1DocumentsId4nOrganizationIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .documents(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1DocumentsId4nOrganizationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.documents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.documents>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1DocumentsId4nOrganizationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1DocumentsId4nOrganizationIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .documents(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1DocumentsId4nOrganizationIdMutationKey() {
  return ['api', '/api/v1/documents/{id4n}/{organizationId}', 'PUT'] as const
}

export function getPutApiV1DocumentsId4nOrganizationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.documents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.documents>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1DocumentsId4nOrganizationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .documents(toValue(params))(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1DocumentsId4nOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.documents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.documents>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>['put']>[1]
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
  const mutationDefaults = getPutApiV1DocumentsId4nOrganizationIdMutationOptions<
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

export function getPostApiV1DocumentsId4nOrganizationIdMutationKey() {
  return ['api', '/api/v1/documents/{id4n}/{organizationId}', 'POST'] as const
}

export function getPostApiV1DocumentsId4nOrganizationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.documents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.documents>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DocumentsId4nOrganizationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .documents(toValue(params))(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1DocumentsId4nOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.documents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.documents>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>['post']>[1]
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
  const mutationDefaults = getPostApiV1DocumentsId4nOrganizationIdMutationOptions<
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

export function getApiV1DocumentsId4nOrganizationIdFileNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.documents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.documents>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>>[0]>,
) {
  return [
    'api',
    '/api/v1/documents/{id4n}/{organizationId}/{fileName}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getApiV1DocumentsId4nOrganizationIdFileNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.documents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.documents>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1DocumentsId4nOrganizationIdFileNameQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .documents(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1DocumentsId4nOrganizationIdFileName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.documents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.documents>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1DocumentsId4nOrganizationIdFileNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1DocumentsId4nOrganizationIdFileNameQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .documents(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiV1DocumentsId4nOrganizationIdFileNameMutationKey() {
  return ['api', '/api/v1/documents/{id4n}/{organizationId}/{fileName}', 'DELETE'] as const
}

export function getDeleteApiV1DocumentsId4nOrganizationIdFileNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.documents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.documents>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1DocumentsId4nOrganizationIdFileNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .documents(toValue(params))(toValue(params2))(toValue(params3))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1DocumentsId4nOrganizationIdFileName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.documents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.documents>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['delete']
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
  const mutationDefaults = getDeleteApiV1DocumentsId4nOrganizationIdFileNameMutationOptions<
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

export function getApiV1DocumentsId4nOrganizationIdFileNameMetadataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.documents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.documents>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>>[0]>,
) {
  return [
    'api',
    '/api/v1/documents/{id4n}/{organizationId}/{fileName}/metadata',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getApiV1DocumentsId4nOrganizationIdFileNameMetadataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.documents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.documents>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['metadata']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1DocumentsId4nOrganizationIdFileNameMetadataQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .documents(toValue(params))(toValue(params2))(toValue(params3))
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1DocumentsId4nOrganizationIdFileNameMetadata<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['metadata']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['metadata']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.documents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.documents>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v1.documents>>
                >['metadata']['get']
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
                  ReturnType<ReturnType<typeof client.api.v1.documents>>
                >['metadata']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1DocumentsId4nOrganizationIdFileNameMetadataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['metadata']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1DocumentsId4nOrganizationIdFileNameMetadataQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .documents(toValue(params))(toValue(params2))(toValue(params3))
          .metadata.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchApiV1DocumentsId4nOrganizationIdFileNameMetadataMutationKey() {
  return ['api', '/api/v1/documents/{id4n}/{organizationId}/{fileName}/metadata', 'PATCH'] as const
}

export function getPatchApiV1DocumentsId4nOrganizationIdFileNameMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['metadata']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.documents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.documents>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['metadata']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['metadata']['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['metadata']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1DocumentsId4nOrganizationIdFileNameMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .documents(toValue(params))(toValue(params2))(toValue(params3))
        .metadata.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1DocumentsId4nOrganizationIdFileNameMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.documents>>>['metadata']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.documents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.documents>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.api.v1.documents>>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v1.documents>>
                >['metadata']['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.documents>>
              >['metadata']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.documents>>
              >['metadata']['patch']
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
  const mutationDefaults = getPatchApiV1DocumentsId4nOrganizationIdFileNameMetadataMutationOptions<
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

export function getPostApiV1GuidsMutationKey() {
  return ['api', '/api/v1/guids', 'POST'] as const
}

export function getPostApiV1GuidsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.guids.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.guids.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.guids.post>[0]
      options?: Parameters<typeof client.api.v1.guids.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GuidsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.guids.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Guids<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.guids.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.guids.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.guids.post>[0]
            options?: Parameters<typeof client.api.v1.guids.post>[1]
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
  const mutationDefaults = getPostApiV1GuidsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1GuidsWithoutCollectionQueryKey(
  options: Parameters<typeof client.api.v1.guids.withoutCollection.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/guids/withoutCollection', keyArgs] as const
}

export function getApiV1GuidsWithoutCollectionQueryOptions(
  options: Parameters<typeof client.api.v1.guids.withoutCollection.get>[0],
) {
  return {
    queryKey: getApiV1GuidsWithoutCollectionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.guids.withoutCollection.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1GuidsWithoutCollection<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.guids.withoutCollection.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.guids.withoutCollection.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.guids.withoutCollection.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.guids.withoutCollection.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1GuidsWithoutCollectionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.guids.withoutCollection.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1GuidsWithoutCollectionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.guids.withoutCollection.get({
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

export function getApiV1GuidsId4nQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.guids>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.guids>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/guids/{id4n}', toValue(params), keyArgs] as const
}

export function getApiV1GuidsId4nQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.guids>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.guids>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1GuidsId4nQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .guids(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1GuidsId4n<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.guids>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.guids>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.guids>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.guids>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.guids>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1GuidsId4nQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.guids>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1GuidsId4nQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .guids(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchApiV1GuidsId4nMutationKey() {
  return ['api', '/api/v1/guids/{id4n}', 'PATCH'] as const
}

export function getPatchApiV1GuidsId4nMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.guids>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.guids>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.guids>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.guids>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.guids>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1GuidsId4nMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.guids(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1GuidsId4n<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.guids>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.guids>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.guids>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.guids>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.guids>['patch']>[1]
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
  const mutationDefaults = getPatchApiV1GuidsId4nMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1HistoryId4nQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.history>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.history>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/history/{id4n}', toValue(params), keyArgs] as const
}

export function getApiV1HistoryId4nQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.history>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.history>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1HistoryId4nQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .history(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1HistoryId4n<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.history>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.history>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.history>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.history>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.history>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1HistoryId4nQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.history>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1HistoryId4nQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .history(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1HistoryId4nMutationKey() {
  return ['api', '/api/v1/history/{id4n}', 'POST'] as const
}

export function getPostApiV1HistoryId4nMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.history>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.history>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.history>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.history>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.history>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1HistoryId4nMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.history(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1HistoryId4n<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.history>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.history>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.history>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.history>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.history>['post']>[1]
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
  const mutationDefaults = getPostApiV1HistoryId4nMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1HistoryId4nOrganizationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.history>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.history>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.history>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/history/{id4n}/{organizationId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV1HistoryId4nOrganizationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.history>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.history>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.history>>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1HistoryId4nOrganizationIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .history(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1HistoryId4nOrganizationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.history>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.history>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1HistoryId4nOrganizationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.history>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1HistoryId4nOrganizationIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .history(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1HistoryId4nOrganizationIdSequenceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.history>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.history>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.api.v1.history>>>[0]>,
) {
  return [
    'api',
    '/api/v1/history/{id4n}/{organizationId}/{sequenceId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getApiV1HistoryId4nOrganizationIdSequenceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.history>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.history>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.api.v1.history>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1HistoryId4nOrganizationIdSequenceIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .history(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1HistoryId4nOrganizationIdSequenceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.history>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.history>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.api.v1.history>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1HistoryId4nOrganizationIdSequenceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1HistoryId4nOrganizationIdSequenceIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .history(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchApiV1HistoryId4nOrganizationIdSequenceIdMutationKey() {
  return ['api', '/api/v1/history/{id4n}/{organizationId}/{sequenceId}', 'PATCH'] as const
}

export function getPatchApiV1HistoryId4nOrganizationIdSequenceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.history>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.history>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.api.v1.history>>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1HistoryId4nOrganizationIdSequenceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .history(toValue(params))(toValue(params2))(toValue(params3))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1HistoryId4nOrganizationIdSequenceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.history>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.history>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.api.v1.history>>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['patch']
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
  const mutationDefaults = getPatchApiV1HistoryId4nOrganizationIdSequenceIdMutationOptions<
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

export function getPutApiV1HistoryId4nOrganizationIdSequenceIdVisibilityMutationKey() {
  return ['api', '/api/v1/history/{id4n}/{organizationId}/{sequenceId}/visibility', 'PUT'] as const
}

export function getPutApiV1HistoryId4nOrganizationIdSequenceIdVisibilityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['visibility']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.history>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.history>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.api.v1.history>>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['visibility']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['visibility']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['visibility']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1HistoryId4nOrganizationIdSequenceIdVisibilityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .history(toValue(params))(toValue(params2))(toValue(params3))
        .visibility.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1HistoryId4nOrganizationIdSequenceIdVisibility<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['visibility']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.history>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.history>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.api.v1.history>>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v1.history>>
                >['visibility']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['visibility']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.history>>>['visibility']['put']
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
  const mutationDefaults = getPutApiV1HistoryId4nOrganizationIdSequenceIdVisibilityMutationOptions<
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

export function getApiV1Id4nsId4nQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.id4ns>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.id4ns>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/id4ns/{id4n}', toValue(params), keyArgs] as const
}

export function getApiV1Id4nsId4nQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.id4ns>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.id4ns>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1Id4nsId4nQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .id4ns(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Id4nsId4n<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.id4ns>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1Id4nsId4nQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.id4ns>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1Id4nsId4nQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .id4ns(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1Id4nsId4nAliasQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.id4ns>[0]>,
) {
  return ['api', '/api/v1/id4ns/{id4n}/alias', toValue(params)] as const
}

export function getApiV1Id4nsId4nAliasQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.id4ns>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.id4ns>['alias']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1Id4nsId4nAliasQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .id4ns(toValue(params))
        .alias.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Id4nsId4nAlias<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.id4ns>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1Id4nsId4nAliasQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.id4ns>['alias']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1Id4nsId4nAliasQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .id4ns(toValue(params))
          .alias.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1Id4nsId4nAliasAliasTypeMutationKey() {
  return ['api', '/api/v1/id4ns/{id4n}/alias/{aliasType}', 'POST'] as const
}

export function getPostApiV1Id4nsId4nAliasAliasTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.id4ns>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.id4ns>['alias']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1Id4nsId4nAliasAliasTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .id4ns(toValue(params))
        .alias(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Id4nsId4nAliasAliasType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.id4ns>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.id4ns>['alias']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']>['post']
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
  const mutationDefaults = getPostApiV1Id4nsId4nAliasAliasTypeMutationOptions<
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

export function getDeleteApiV1Id4nsId4nAliasAliasTypeMutationKey() {
  return ['api', '/api/v1/id4ns/{id4n}/alias/{aliasType}', 'DELETE'] as const
}

export function getDeleteApiV1Id4nsId4nAliasAliasTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.id4ns>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.id4ns>['alias']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1Id4nsId4nAliasAliasTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .id4ns(toValue(params))
        .alias(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1Id4nsId4nAliasAliasType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.id4ns>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.id4ns>['alias']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.id4ns>['alias']>['delete']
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
  const mutationDefaults = getDeleteApiV1Id4nsId4nAliasAliasTypeMutationOptions<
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

export function getApiV1Id4nsId4nCollectionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.id4ns>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.id4ns>['collections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/id4ns/{id4n}/collections', toValue(params), keyArgs] as const
}

export function getApiV1Id4nsId4nCollectionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.id4ns>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.id4ns>['collections']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1Id4nsId4nCollectionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .id4ns(toValue(params))
        .collections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Id4nsId4nCollections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['collections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['collections']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.id4ns>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['collections']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['collections']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1Id4nsId4nCollectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.id4ns>['collections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1Id4nsId4nCollectionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .id4ns(toValue(params))
          .collections.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1Id4nsId4nPropertiesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.id4ns>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.id4ns>['properties']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/id4ns/{id4n}/properties', toValue(params), keyArgs] as const
}

export function getApiV1Id4nsId4nPropertiesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.id4ns>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.id4ns>['properties']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1Id4nsId4nPropertiesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .id4ns(toValue(params))
        .properties.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Id4nsId4nProperties<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['properties']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['properties']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.id4ns>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['properties']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['properties']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1Id4nsId4nPropertiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.id4ns>['properties']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1Id4nsId4nPropertiesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .id4ns(toValue(params))
          .properties.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiV1Id4nsId4nPropertiesMutationKey() {
  return ['api', '/api/v1/id4ns/{id4n}/properties', 'DELETE'] as const
}

export function getDeleteApiV1Id4nsId4nPropertiesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['properties']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.id4ns>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['properties']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.id4ns>['properties']['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.id4ns>['properties']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1Id4nsId4nPropertiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .id4ns(toValue(params))
        .properties.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1Id4nsId4nProperties<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['properties']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.id4ns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['properties']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.id4ns>['properties']['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.id4ns>['properties']['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1Id4nsId4nPropertiesMutationOptions<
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

export function getPatchApiV1Id4nsId4nPropertiesMutationKey() {
  return ['api', '/api/v1/id4ns/{id4n}/properties', 'PATCH'] as const
}

export function getPatchApiV1Id4nsId4nPropertiesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['properties']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.id4ns>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['properties']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.id4ns>['properties']['patch']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.id4ns>['properties']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1Id4nsId4nPropertiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .id4ns(toValue(params))
        .properties.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1Id4nsId4nProperties<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['properties']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.id4ns>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.id4ns>['properties']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.id4ns>['properties']['patch']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.id4ns>['properties']['patch']>[1]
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
  const mutationDefaults = getPatchApiV1Id4nsId4nPropertiesMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ImportGs1MutationKey() {
  return ['api', '/api/v1/import/gs1', 'POST'] as const
}

export function getPostApiV1ImportGs1MutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.import.gs1.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.import.gs1.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.import.gs1.post>[0]
      options?: Parameters<typeof client.api.v1.import.gs1.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ImportGs1MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.import.gs1.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ImportGs1<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.import.gs1.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.import.gs1.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.import.gs1.post>[0]
            options?: Parameters<typeof client.api.v1.import.gs1.post>[1]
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
  const mutationDefaults = getPostApiV1ImportGs1MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1InfoQueryKey() {
  return ['api', '/api/v1/info'] as const
}

export function getApiV1InfoQueryOptions(options?: Parameters<typeof client.api.v1.info.get>[0]) {
  return {
    queryKey: getApiV1InfoQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Info<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.info.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.info.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1InfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1InfoQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.info.get({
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

export function getApiV1MicrostorageId4nOrganizationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.microstorage>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.microstorage>>[0]>,
) {
  return [
    'api',
    '/api/v1/microstorage/{id4n}/{organization}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiV1MicrostorageId4nOrganizationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.microstorage>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.microstorage>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.microstorage>>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1MicrostorageId4nOrganizationQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .microstorage(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1MicrostorageId4nOrganization<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.microstorage>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.microstorage>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.microstorage>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.microstorage>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.microstorage>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.microstorage>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1MicrostorageId4nOrganizationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.microstorage>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1MicrostorageId4nOrganizationQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .microstorage(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1MicrostorageId4nOrganizationMutationKey() {
  return ['api', '/api/v1/microstorage/{id4n}/{organization}', 'PUT'] as const
}

export function getPutApiV1MicrostorageId4nOrganizationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.microstorage>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.microstorage>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.microstorage>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.microstorage>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v1.microstorage>>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.microstorage>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1MicrostorageId4nOrganizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .microstorage(toValue(params))(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1MicrostorageId4nOrganization<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.microstorage>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.microstorage>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.microstorage>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.microstorage>>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.api.v1.microstorage>>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.microstorage>>['put']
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
  const mutationDefaults = getPutApiV1MicrostorageId4nOrganizationMutationOptions<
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

export function getApiV1MultipleId4nsPropertiesQueryKey(
  options: Parameters<typeof client.api.v1.multiple.id4ns.properties.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/multiple/id4ns/properties', keyArgs] as const
}

export function getApiV1MultipleId4nsPropertiesQueryOptions(
  options: Parameters<typeof client.api.v1.multiple.id4ns.properties.get>[0],
) {
  return {
    queryKey: getApiV1MultipleId4nsPropertiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.multiple.id4ns.properties.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1MultipleId4nsProperties<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.multiple.id4ns.properties.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.multiple.id4ns.properties.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.multiple.id4ns.properties.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.multiple.id4ns.properties.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1MultipleId4nsPropertiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.multiple.id4ns.properties.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1MultipleId4nsPropertiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.multiple.id4ns.properties.get({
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

export function getPostApiV1OrganizationsMutationKey() {
  return ['api', '/api/v1/organizations', 'POST'] as const
}

export function getPostApiV1OrganizationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.organizations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.organizations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.organizations.post>[0]
      options?: Parameters<typeof client.api.v1.organizations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1OrganizationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.organizations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Organizations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.organizations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.organizations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.organizations.post>[0]
            options?: Parameters<typeof client.api.v1.organizations.post>[1]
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
  const mutationDefaults = getPostApiV1OrganizationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1OrganizationsOrganizationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
) {
  return ['api', '/api/v1/organizations/{organizationId}', toValue(params)] as const
}

export function getApiV1OrganizationsOrganizationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.organizations>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1OrganizationsOrganizationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .organizations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1OrganizationsOrganizationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1OrganizationsOrganizationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.organizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1OrganizationsOrganizationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .organizations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1OrganizationsOrganizationIdMutationKey() {
  return ['api', '/api/v1/organizations/{organizationId}', 'PUT'] as const
}

export function getPutApiV1OrganizationsOrganizationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.organizations>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.organizations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1OrganizationsOrganizationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.organizations(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1OrganizationsOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.organizations>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.organizations>['put']>[1]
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
  const mutationDefaults = getPutApiV1OrganizationsOrganizationIdMutationOptions<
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

export function getDeleteApiV1OrganizationsOrganizationIdMutationKey() {
  return ['api', '/api/v1/organizations/{organizationId}', 'DELETE'] as const
}

export function getDeleteApiV1OrganizationsOrganizationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.organizations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.organizations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1OrganizationsOrganizationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .organizations(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1OrganizationsOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.organizations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.organizations>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1OrganizationsOrganizationIdMutationOptions<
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

export function getApiV1OrganizationsOrganizationIdAddressesBillingQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
) {
  return [
    'api',
    '/api/v1/organizations/{organizationId}/addresses/billing',
    toValue(params),
  ] as const
}

export function getApiV1OrganizationsOrganizationIdAddressesBillingQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV1OrganizationsOrganizationIdAddressesBillingQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .organizations(toValue(params))
        .addresses.billing.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1OrganizationsOrganizationIdAddressesBilling<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1OrganizationsOrganizationIdAddressesBillingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1OrganizationsOrganizationIdAddressesBillingQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .organizations(toValue(params))
          .addresses.billing.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1OrganizationsOrganizationIdAddressesBillingMutationKey() {
  return ['api', '/api/v1/organizations/{organizationId}/addresses/billing', 'PUT'] as const
}

export function getPutApiV1OrganizationsOrganizationIdAddressesBillingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1OrganizationsOrganizationIdAddressesBillingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .organizations(toValue(params))
        .addresses.billing.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1OrganizationsOrganizationIdAddressesBilling<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['put']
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
  const mutationDefaults = getPutApiV1OrganizationsOrganizationIdAddressesBillingMutationOptions<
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

export function getDeleteApiV1OrganizationsOrganizationIdAddressesBillingMutationKey() {
  return ['api', '/api/v1/organizations/{organizationId}/addresses/billing', 'DELETE'] as const
}

export function getDeleteApiV1OrganizationsOrganizationIdAddressesBillingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1OrganizationsOrganizationIdAddressesBillingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .organizations(toValue(params))
        .addresses.billing.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1OrganizationsOrganizationIdAddressesBilling<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.organizations>['addresses']['billing']['delete']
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
  const mutationDefaults = getDeleteApiV1OrganizationsOrganizationIdAddressesBillingMutationOptions<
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

export function getApiV1OrganizationsOrganizationIdAddressesDefaultQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
) {
  return [
    'api',
    '/api/v1/organizations/{organizationId}/addresses/default',
    toValue(params),
  ] as const
}

export function getApiV1OrganizationsOrganizationIdAddressesDefaultQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
  options?: Parameters<
    ReturnType<typeof client.api.v1.organizations>['addresses']['default']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV1OrganizationsOrganizationIdAddressesDefaultQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .organizations(toValue(params))
        .addresses.default.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1OrganizationsOrganizationIdAddressesDefault<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.organizations>['addresses']['default']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.organizations>['addresses']['default']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.organizations>['addresses']['default']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.organizations>['addresses']['default']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1OrganizationsOrganizationIdAddressesDefaultQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v1.organizations>['addresses']['default']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1OrganizationsOrganizationIdAddressesDefaultQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .organizations(toValue(params))
          .addresses.default.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1OrganizationsOrganizationIdAddressesDefaultMutationKey() {
  return ['api', '/api/v1/organizations/{organizationId}/addresses/default', 'PUT'] as const
}

export function getPutApiV1OrganizationsOrganizationIdAddressesDefaultMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.organizations>['addresses']['default']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.organizations>['addresses']['default']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.organizations>['addresses']['default']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.organizations>['addresses']['default']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1OrganizationsOrganizationIdAddressesDefaultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .organizations(toValue(params))
        .addresses.default.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1OrganizationsOrganizationIdAddressesDefault<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.organizations>['addresses']['default']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.organizations>['addresses']['default']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.organizations>['addresses']['default']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.organizations>['addresses']['default']['put']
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
  const mutationDefaults = getPutApiV1OrganizationsOrganizationIdAddressesDefaultMutationOptions<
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

export function getApiV1OrganizationsOrganizationIdCollectionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.organizations>['collections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/organizations/{organizationId}/collections',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiV1OrganizationsOrganizationIdCollectionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.organizations>['collections']['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1OrganizationsOrganizationIdCollectionsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .organizations(toValue(params))
        .collections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1OrganizationsOrganizationIdCollections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['collections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.organizations>['collections']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.organizations>['collections']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.organizations>['collections']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1OrganizationsOrganizationIdCollectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.organizations>['collections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1OrganizationsOrganizationIdCollectionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .organizations(toValue(params))
          .collections.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1OrganizationsOrganizationIdLogoMutationKey() {
  return ['api', '/api/v1/organizations/{organizationId}/logo', 'POST'] as const
}

export function getPostApiV1OrganizationsOrganizationIdLogoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['logo']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['logo']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.organizations>['logo']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.organizations>['logo']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1OrganizationsOrganizationIdLogoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .organizations(toValue(params))
        .logo.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1OrganizationsOrganizationIdLogo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['logo']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['logo']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.organizations>['logo']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.organizations>['logo']['post']>[1]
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
  const mutationDefaults = getPostApiV1OrganizationsOrganizationIdLogoMutationOptions<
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

export function getDeleteApiV1OrganizationsOrganizationIdLogoMutationKey() {
  return ['api', '/api/v1/organizations/{organizationId}/logo', 'DELETE'] as const
}

export function getDeleteApiV1OrganizationsOrganizationIdLogoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['logo']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['logo']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.organizations>['logo']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.organizations>['logo']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1OrganizationsOrganizationIdLogoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .organizations(toValue(params))
        .logo.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1OrganizationsOrganizationIdLogo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['logo']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['logo']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.organizations>['logo']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.organizations>['logo']['delete']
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
  const mutationDefaults = getDeleteApiV1OrganizationsOrganizationIdLogoMutationOptions<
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

export function getApiV1OrganizationsOrganizationIdMessagingQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
) {
  return ['api', '/api/v1/organizations/{organizationId}/messaging', toValue(params)] as const
}

export function getApiV1OrganizationsOrganizationIdMessagingQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.organizations>['messaging']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1OrganizationsOrganizationIdMessagingQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .organizations(toValue(params))
        .messaging.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1OrganizationsOrganizationIdMessaging<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['messaging']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.organizations>['messaging']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['messaging']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['messaging']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1OrganizationsOrganizationIdMessagingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.organizations>['messaging']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1OrganizationsOrganizationIdMessagingQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .organizations(toValue(params))
          .messaging.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchApiV1OrganizationsOrganizationIdMessagingMutationKey() {
  return ['api', '/api/v1/organizations/{organizationId}/messaging', 'PATCH'] as const
}

export function getPatchApiV1OrganizationsOrganizationIdMessagingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.organizations>['messaging']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['messaging']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.organizations>['messaging']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.organizations>['messaging']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1OrganizationsOrganizationIdMessagingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .organizations(toValue(params))
        .messaging.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiV1OrganizationsOrganizationIdMessaging<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.organizations>['messaging']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.organizations>['messaging']['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.organizations>['messaging']['patch']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.organizations>['messaging']['patch']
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
  const mutationDefaults = getPatchApiV1OrganizationsOrganizationIdMessagingMutationOptions<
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

export function getPostApiV1OrganizationsOrganizationIdMessagingEnqueueCustomMessageMutationKey() {
  return [
    'api',
    '/api/v1/organizations/{organizationId}/messaging/enqueueCustomMessage',
    'POST',
  ] as const
}

export function getPostApiV1OrganizationsOrganizationIdMessagingEnqueueCustomMessageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.organizations>['messaging']['enqueueCustomMessage']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.api.v1.organizations
          >['messaging']['enqueueCustomMessage']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.organizations>['messaging']['enqueueCustomMessage']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.organizations>['messaging']['enqueueCustomMessage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1OrganizationsOrganizationIdMessagingEnqueueCustomMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .organizations(toValue(params))
        .messaging.enqueueCustomMessage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1OrganizationsOrganizationIdMessagingEnqueueCustomMessage<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.organizations>['messaging']['enqueueCustomMessage']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  typeof client.api.v1.organizations
                >['messaging']['enqueueCustomMessage']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                typeof client.api.v1.organizations
              >['messaging']['enqueueCustomMessage']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.api.v1.organizations
              >['messaging']['enqueueCustomMessage']['post']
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
    getPostApiV1OrganizationsOrganizationIdMessagingEnqueueCustomMessageMutationOptions<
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

export function getApiV1OrganizationsOrganizationIdPartnerQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.organizations>['partner']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/organizations/{organizationId}/partner',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiV1OrganizationsOrganizationIdPartnerQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.organizations>['partner']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1OrganizationsOrganizationIdPartnerQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .organizations(toValue(params))
        .partner.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1OrganizationsOrganizationIdPartner<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['partner']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['partner']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['partner']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['partner']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1OrganizationsOrganizationIdPartnerQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.organizations>['partner']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1OrganizationsOrganizationIdPartnerQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .organizations(toValue(params))
          .partner.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1OrganizationsOrganizationIdPartnerMutationKey() {
  return ['api', '/api/v1/organizations/{organizationId}/partner', 'PUT'] as const
}

export function getPutApiV1OrganizationsOrganizationIdPartnerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['partner']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['partner']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.organizations>['partner']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.organizations>['partner']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1OrganizationsOrganizationIdPartnerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .organizations(toValue(params))
        .partner.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1OrganizationsOrganizationIdPartner<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['partner']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['partner']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.organizations>['partner']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.organizations>['partner']['put']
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
  const mutationDefaults = getPutApiV1OrganizationsOrganizationIdPartnerMutationOptions<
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

export function getDeleteApiV1OrganizationsOrganizationIdPartnerMutationKey() {
  return ['api', '/api/v1/organizations/{organizationId}/partner', 'DELETE'] as const
}

export function getDeleteApiV1OrganizationsOrganizationIdPartnerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.organizations>['partner']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['partner']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.organizations>['partner']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.organizations>['partner']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1OrganizationsOrganizationIdPartnerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .organizations(toValue(params))
        .partner.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1OrganizationsOrganizationIdPartner<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.organizations>['partner']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.organizations>['partner']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.organizations>['partner']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.organizations>['partner']['delete']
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
  const mutationDefaults = getDeleteApiV1OrganizationsOrganizationIdPartnerMutationOptions<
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

export function getApiV1OrganizationsOrganizationIdPrivilegesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
) {
  return ['api', '/api/v1/organizations/{organizationId}/privileges', toValue(params)] as const
}

export function getApiV1OrganizationsOrganizationIdPrivilegesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.organizations>['privileges']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1OrganizationsOrganizationIdPrivilegesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .organizations(toValue(params))
        .privileges.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1OrganizationsOrganizationIdPrivileges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['privileges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.organizations>['privileges']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.organizations>['privileges']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.organizations>['privileges']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1OrganizationsOrganizationIdPrivilegesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.organizations>['privileges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1OrganizationsOrganizationIdPrivilegesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .organizations(toValue(params))
          .privileges.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1OrganizationsOrganizationIdRolesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.organizations>['roles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/organizations/{organizationId}/roles', toValue(params), keyArgs] as const
}

export function getApiV1OrganizationsOrganizationIdRolesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.organizations>['roles']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1OrganizationsOrganizationIdRolesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .organizations(toValue(params))
        .roles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1OrganizationsOrganizationIdRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['roles']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['roles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['roles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1OrganizationsOrganizationIdRolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.organizations>['roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1OrganizationsOrganizationIdRolesQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .organizations(toValue(params))
          .roles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1OrganizationsOrganizationIdUsersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.organizations>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/organizations/{organizationId}/users', toValue(params), keyArgs] as const
}

export function getApiV1OrganizationsOrganizationIdUsersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.organizations>['users']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1OrganizationsOrganizationIdUsersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .organizations(toValue(params))
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1OrganizationsOrganizationIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['users']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.organizations>['users']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1OrganizationsOrganizationIdUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.organizations>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1OrganizationsOrganizationIdUsersQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .organizations(toValue(params))
          .users.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1OrganizationsOrganizationIdUsersInviteMutationKey() {
  return ['api', '/api/v1/organizations/{organizationId}/users/invite', 'POST'] as const
}

export function getPostApiV1OrganizationsOrganizationIdUsersInviteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.organizations>['users']['invite']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.organizations>['users']['invite']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.organizations>['users']['invite']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.organizations>['users']['invite']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1OrganizationsOrganizationIdUsersInviteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .organizations(toValue(params))
        .users.invite.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1OrganizationsOrganizationIdUsersInvite<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.organizations>['users']['invite']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.organizations>['users']['invite']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.organizations>['users']['invite']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.organizations>['users']['invite']['post']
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
  const mutationDefaults = getPostApiV1OrganizationsOrganizationIdUsersInviteMutationOptions<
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

export function getApiV1OrganizationsOrganizationIdUsersUsernameRolesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.organizations>['users']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/organizations/{organizationId}/users/{username}/roles',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV1OrganizationsOrganizationIdUsersUsernameRolesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.organizations>['users']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1OrganizationsOrganizationIdUsersUsernameRolesQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .organizations(toValue(params))
        .users(toValue(params2))
        .roles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1OrganizationsOrganizationIdUsersUsernameRoles<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.organizations>['users']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1OrganizationsOrganizationIdUsersUsernameRolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1OrganizationsOrganizationIdUsersUsernameRolesQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .organizations(toValue(params))
          .users(toValue(params2))
          .roles.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1OrganizationsOrganizationIdUsersUsernameRolesMutationKey() {
  return ['api', '/api/v1/organizations/{organizationId}/users/{username}/roles', 'POST'] as const
}

export function getPostApiV1OrganizationsOrganizationIdUsersUsernameRolesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.organizations>['users']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1OrganizationsOrganizationIdUsersUsernameRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .organizations(toValue(params))
        .users(toValue(params2))
        .roles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1OrganizationsOrganizationIdUsersUsernameRoles<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.organizations>['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['post']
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
  const mutationDefaults = getPostApiV1OrganizationsOrganizationIdUsersUsernameRolesMutationOptions<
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

export function getDeleteApiV1OrganizationsOrganizationIdUsersUsernameRolesMutationKey() {
  return ['api', '/api/v1/organizations/{organizationId}/users/{username}/roles', 'DELETE'] as const
}

export function getDeleteApiV1OrganizationsOrganizationIdUsersUsernameRolesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.organizations>['users']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1OrganizationsOrganizationIdUsersUsernameRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .organizations(toValue(params))
        .users(toValue(params2))
        .roles.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1OrganizationsOrganizationIdUsersUsernameRoles<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.organizations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.organizations>['users']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.organizations>['users']
                >['roles']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.organizations>['users']>['roles']['delete']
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
    getDeleteApiV1OrganizationsOrganizationIdUsersUsernameRolesMutationOptions<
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

export function getApiV1PublicDocumentsId4nQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.public.documents>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.public.documents>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/public/documents/{id4n}', toValue(params), keyArgs] as const
}

export function getApiV1PublicDocumentsId4nQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.public.documents>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.public.documents>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1PublicDocumentsId4nQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.public
        .documents(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1PublicDocumentsId4n<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.public.documents>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.public.documents>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.public.documents>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.public.documents>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.public.documents>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1PublicDocumentsId4nQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.public.documents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1PublicDocumentsId4nQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.public
          .documents(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1PublicDocumentsId4nOrganizationIdFileNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.public.documents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.public.documents>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.public.documents>>>[0]
  >,
) {
  return [
    'api',
    '/api/v1/public/documents/{id4n}/{organizationId}/{fileName}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getApiV1PublicDocumentsId4nOrganizationIdFileNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.public.documents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.public.documents>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.public.documents>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v1.public.documents>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1PublicDocumentsId4nOrganizationIdFileNameQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.public
        .documents(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1PublicDocumentsId4nOrganizationIdFileName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.public.documents>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.public.documents>>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.public.documents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.public.documents>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.public.documents>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.api.v1.public.documents>>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.api.v1.public.documents>>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1PublicDocumentsId4nOrganizationIdFileNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.public.documents>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1PublicDocumentsId4nOrganizationIdFileNameQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.public
          .documents(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1PublicDocumentsId4nOrganizationIdFileNameMetadataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.public.documents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.public.documents>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.public.documents>>>[0]
  >,
) {
  return [
    'api',
    '/api/v1/public/documents/{id4n}/{organizationId}/{fileName}/metadata',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getApiV1PublicDocumentsId4nOrganizationIdFileNameMetadataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.public.documents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.public.documents>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.public.documents>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v1.public.documents>>>['metadata']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiV1PublicDocumentsId4nOrganizationIdFileNameMetadataQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.public
        .documents(toValue(params))(toValue(params2))(toValue(params3))
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1PublicDocumentsId4nOrganizationIdFileNameMetadata<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.public.documents>>>['metadata']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.public.documents>>>['metadata']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.public.documents>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.public.documents>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.api.v1.public.documents>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v1.public.documents>>
                >['metadata']['get']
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
                  ReturnType<ReturnType<typeof client.api.v1.public.documents>>
                >['metadata']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1PublicDocumentsId4nOrganizationIdFileNameMetadataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.public.documents>>>['metadata']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1PublicDocumentsId4nOrganizationIdFileNameMetadataQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.public
          .documents(toValue(params))(toValue(params2))(toValue(params3))
          .metadata.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1PublicHistoryId4nQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.public.history>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.public.history>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/public/history/{id4n}', toValue(params), keyArgs] as const
}

export function getApiV1PublicHistoryId4nQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.public.history>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.public.history>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1PublicHistoryId4nQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.public
        .history(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1PublicHistoryId4n<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.public.history>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.public.history>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.public.history>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.public.history>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.public.history>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1PublicHistoryId4nQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.public.history>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1PublicHistoryId4nQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.public
          .history(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1PublicImageImageIDQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.public.image>[0]>,
) {
  return ['api', '/api/v1/public/image/{imageID}', toValue(params)] as const
}

export function getApiV1PublicImageImageIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.public.image>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.public.image>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1PublicImageImageIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.public
        .image(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1PublicImageImageID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.public.image>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.public.image>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.public.image>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.public.image>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.public.image>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1PublicImageImageIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.public.image>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1PublicImageImageIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.public
          .image(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1PublicOrganizationsOrganizationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.public.organizations>[0]>,
) {
  return ['api', '/api/v1/public/organizations/{organizationId}', toValue(params)] as const
}

export function getApiV1PublicOrganizationsOrganizationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.public.organizations>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.public.organizations>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1PublicOrganizationsOrganizationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.public
        .organizations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1PublicOrganizationsOrganizationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.public.organizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.public.organizations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.public.organizations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.public.organizations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.public.organizations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1PublicOrganizationsOrganizationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.public.organizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1PublicOrganizationsOrganizationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.public
          .organizations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1PublicRoutesId4nQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.public.routes>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.public.routes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/public/routes/{id4n}', toValue(params), keyArgs] as const
}

export function getApiV1PublicRoutesId4nQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.public.routes>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.public.routes>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1PublicRoutesId4nQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.public
        .routes(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1PublicRoutesId4n<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.public.routes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.public.routes>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.public.routes>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.public.routes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.public.routes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1PublicRoutesId4nQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.public.routes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1PublicRoutesId4nQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.public
          .routes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1RolesQueryKey(options?: Parameters<typeof client.api.v1.roles.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/roles', keyArgs] as const
}

export function getApiV1RolesQueryOptions(options?: Parameters<typeof client.api.v1.roles.get>[0]) {
  return {
    queryKey: getApiV1RolesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Roles<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.roles.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.roles.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1RolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1RolesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.roles.get({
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

export function getApiV1RoutingfilesId4nQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.routingfiles>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.routingfiles>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/routingfiles/{id4n}', toValue(params), keyArgs] as const
}

export function getApiV1RoutingfilesId4nQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.routingfiles>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.routingfiles>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1RoutingfilesId4nQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .routingfiles(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1RoutingfilesId4n<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.routingfiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.routingfiles>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.routingfiles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.routingfiles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.routingfiles>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1RoutingfilesId4nQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.routingfiles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1RoutingfilesId4nQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .routingfiles(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1RoutingfilesId4nMutationKey() {
  return ['api', '/api/v1/routingfiles/{id4n}', 'PUT'] as const
}

export function getPutApiV1RoutingfilesId4nMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.routingfiles>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.routingfiles>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.routingfiles>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.routingfiles>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.routingfiles>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1RoutingfilesId4nMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.routingfiles(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1RoutingfilesId4n<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.routingfiles>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.routingfiles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.routingfiles>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.routingfiles>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.routingfiles>['put']>[1]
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
  const mutationDefaults = getPutApiV1RoutingfilesId4nMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1RoutingfilesId4nRouteTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.routingfiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.routingfiles>['route']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.routingfiles>['route']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/routingfiles/{id4n}/route/{type}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV1RoutingfilesId4nRouteTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.routingfiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.routingfiles>['route']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.routingfiles>['route']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV1RoutingfilesId4nRouteTypeQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .routingfiles(toValue(params))
        .route(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1RoutingfilesId4nRouteType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.routingfiles>['route']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.routingfiles>['route']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.routingfiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.routingfiles>['route']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.routingfiles>['route']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.routingfiles>['route']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1RoutingfilesId4nRouteTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.routingfiles>['route']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1RoutingfilesId4nRouteTypeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .routingfiles(toValue(params))
          .route(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1RoutingfilesId4nRoutesTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.routingfiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.routingfiles>['routes']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.routingfiles>['routes']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/routingfiles/{id4n}/routes/{type}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV1RoutingfilesId4nRoutesTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.routingfiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.routingfiles>['routes']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.routingfiles>['routes']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiV1RoutingfilesId4nRoutesTypeQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .routingfiles(toValue(params))
        .routes(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1RoutingfilesId4nRoutesType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.routingfiles>['routes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.routingfiles>['routes']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.routingfiles>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.routingfiles>['routes']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.routingfiles>['routes']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.routingfiles>['routes']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1RoutingfilesId4nRoutesTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.routingfiles>['routes']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1RoutingfilesId4nRoutesTypeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .routingfiles(toValue(params))
          .routes(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1SearchGuidsQueryKey(
  options: Parameters<typeof client.api.v1.search.guids.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/search/guids', keyArgs] as const
}

export function getApiV1SearchGuidsQueryOptions(
  options: Parameters<typeof client.api.v1.search.guids.get>[0],
) {
  return {
    queryKey: getApiV1SearchGuidsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.search.guids.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1SearchGuids<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.search.guids.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.search.guids.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.search.guids.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.search.guids.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1SearchGuidsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.search.guids.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1SearchGuidsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.search.guids.get({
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

export function getApiV1SearchGuidsAliasesTypesQueryKey() {
  return ['api', '/api/v1/search/guids/aliases/types'] as const
}

export function getApiV1SearchGuidsAliasesTypesQueryOptions(
  options?: Parameters<typeof client.api.v1.search.guids.aliases.types.get>[0],
) {
  return {
    queryKey: getApiV1SearchGuidsAliasesTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.search.guids.aliases.types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1SearchGuidsAliasesTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.search.guids.aliases.types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.search.guids.aliases.types.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.search.guids.aliases.types.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.search.guids.aliases.types.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1SearchGuidsAliasesTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.search.guids.aliases.types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1SearchGuidsAliasesTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.search.guids.aliases.types.get({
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

export function getPutApiV1TransfersId4nReceiveInfoMutationKey() {
  return ['api', '/api/v1/transfers/{id4n}/receiveInfo', 'PUT'] as const
}

export function getPutApiV1TransfersId4nReceiveInfoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.transfers>['receiveInfo']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.transfers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.transfers>['receiveInfo']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.transfers>['receiveInfo']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.transfers>['receiveInfo']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1TransfersId4nReceiveInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .transfers(toValue(params))
        .receiveInfo.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1TransfersId4nReceiveInfo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.transfers>['receiveInfo']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.transfers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.transfers>['receiveInfo']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.transfers>['receiveInfo']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.transfers>['receiveInfo']['put']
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
  const mutationDefaults = getPutApiV1TransfersId4nReceiveInfoMutationOptions<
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

export function getApiV1TransfersId4nSendInfoQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.transfers>[0]>,
) {
  return ['api', '/api/v1/transfers/{id4n}/sendInfo', toValue(params)] as const
}

export function getApiV1TransfersId4nSendInfoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.transfers>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.transfers>['sendInfo']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1TransfersId4nSendInfoQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .transfers(toValue(params))
        .sendInfo.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TransfersId4nSendInfo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.transfers>['sendInfo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.transfers>['sendInfo']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.transfers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.transfers>['sendInfo']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.transfers>['sendInfo']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TransfersId4nSendInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.transfers>['sendInfo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1TransfersId4nSendInfoQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .transfers(toValue(params))
          .sendInfo.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1TransfersId4nSendInfoMutationKey() {
  return ['api', '/api/v1/transfers/{id4n}/sendInfo', 'PUT'] as const
}

export function getPutApiV1TransfersId4nSendInfoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.transfers>['sendInfo']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.transfers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.transfers>['sendInfo']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.transfers>['sendInfo']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.transfers>['sendInfo']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1TransfersId4nSendInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .transfers(toValue(params))
        .sendInfo.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1TransfersId4nSendInfo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.transfers>['sendInfo']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.transfers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.transfers>['sendInfo']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.transfers>['sendInfo']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.transfers>['sendInfo']['put']>[1]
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
  const mutationDefaults = getPutApiV1TransfersId4nSendInfoMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1UserOrganizationsQueryKey(
  options?: Parameters<typeof client.api.v1.user.organizations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/user/organizations', keyArgs] as const
}

export function getApiV1UserOrganizationsQueryOptions(
  options?: Parameters<typeof client.api.v1.user.organizations.get>[0],
) {
  return {
    queryKey: getApiV1UserOrganizationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.user.organizations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1UserOrganizations<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.user.organizations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.user.organizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.user.organizations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.user.organizations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1UserOrganizationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.user.organizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1UserOrganizationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.user.organizations.get({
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

export function getApiV1UsersQueryKey(options?: Parameters<typeof client.api.v1.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users', keyArgs] as const
}

export function getApiV1UsersQueryOptions(options?: Parameters<typeof client.api.v1.users.get>[0]) {
  return {
    queryKey: getApiV1UsersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Users<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.users.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.users.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1UsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1UsersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.users.get({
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

export function getApiV1UsersUsernameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.users>[0]>,
) {
  return ['api', '/api/v1/users/{username}', toValue(params)] as const
}

export function getApiV1UsersUsernameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.users>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v1.users>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1UsersUsernameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .users(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1UsersUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1UsersUsernameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1UsersUsernameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGoGuidQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.go>[0]>) {
  return ['go', '/go/{guid}', toValue(params)] as const
}

export function getGoGuidQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.go>[0]>,
  options?: Parameters<ReturnType<typeof client.go>['get']>[0],
) {
  return {
    queryKey: computed(() => getGoGuidQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .go(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useGoGuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.go>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.go>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.go>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.go>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.go>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGoGuidQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.go>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getGoGuidQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .go(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostLoginMutationKey() {
  return ['login', '/login', 'POST'] as const
}

export function getPostLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.login.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.login.post>[0]
      options?: Parameters<typeof client.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.login.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.login.post>[0]
            options?: Parameters<typeof client.login.post>[1]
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
  const mutationDefaults = getPostLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getWhoisId4nQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.whois>[0]>) {
  return ['whois', '/whois/{id4n}', toValue(params)] as const
}

export function getWhoisId4nQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.whois>[0]>,
  options?: Parameters<ReturnType<typeof client.whois>['get']>[0],
) {
  return {
    queryKey: computed(() => getWhoisId4nQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .whois(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useWhoisId4n<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.whois>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.whois>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.whois>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.whois>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.whois>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getWhoisId4nQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.whois>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getWhoisId4nQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .whois(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
