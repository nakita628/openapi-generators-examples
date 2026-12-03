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

export function getApiKey() {
  return ['api'] as const
}

export function getWebcronKey() {
  return ['webcron'] as const
}

export function getPostApiV1LoginMutationKey() {
  return ['api', '/api/v1/login', 'POST'] as const
}

export function getPostApiV1LoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.login.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.login.post>[0]
      options: Parameters<typeof client.api.v1.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Login<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.login.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.login.post>[0]
            options: Parameters<typeof client.api.v1.login.post>[1]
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
  const mutationDefaults = getPostApiV1LoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ActivitiesQueryKey(
  options: Parameters<typeof client.api.v1.activities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/activities', keyArgs] as const
}

export function getApiV1ActivitiesQueryOptions(
  options: Parameters<typeof client.api.v1.activities.get>[0],
) {
  return {
    queryKey: getApiV1ActivitiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.activities.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Activities<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.activities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.activities.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.activities.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.activities.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ActivitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.activities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ActivitiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.activities.get({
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

export function getApiV1ActivitiesDownloadEntityActivityIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.activities.download_entity>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.activities.download_entity>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/activities/download_entity/{activity_id}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiV1ActivitiesDownloadEntityActivityIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.activities.download_entity>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.activities.download_entity>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ActivitiesDownloadEntityActivityIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.activities
        .download_entity(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ActivitiesDownloadEntityActivityId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.activities.download_entity>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.activities.download_entity>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.activities.download_entity>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.activities.download_entity>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.activities.download_entity>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ActivitiesDownloadEntityActivityIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.activities.download_entity>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1ActivitiesDownloadEntityActivityIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.activities
          .download_entity(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1ActivitiesEntityMutationKey() {
  return ['api', '/api/v1/activities/entity', 'POST'] as const
}

export function getPostApiV1ActivitiesEntityMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.activities.entity.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.activities.entity.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.activities.entity.post>[0]
      options: Parameters<typeof client.api.v1.activities.entity.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ActivitiesEntityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.activities.entity.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ActivitiesEntity<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.activities.entity.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.activities.entity.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.activities.entity.post>[0]
            options: Parameters<typeof client.api.v1.activities.entity.post>[1]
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
  const mutationDefaults = getPostApiV1ActivitiesEntityMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ActivitiesNotesMutationKey() {
  return ['api', '/api/v1/activities/notes', 'POST'] as const
}

export function getPostApiV1ActivitiesNotesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.activities.notes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.activities.notes.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.activities.notes.post>[0]
      options: Parameters<typeof client.api.v1.activities.notes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ActivitiesNotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.activities.notes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ActivitiesNotes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.activities.notes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.activities.notes.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.activities.notes.post>[0]
            options: Parameters<typeof client.api.v1.activities.notes.post>[1]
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
  const mutationDefaults = getPostApiV1ActivitiesNotesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1PasskeysLoginOptionsMutationKey() {
  return ['api', '/api/v1/passkeys/login/options', 'POST'] as const
}

export function getPostApiV1PasskeysLoginOptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.passkeys.login.options.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.passkeys.login.options.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.passkeys.login.options.post>[0]
      options?: Parameters<typeof client.api.v1.passkeys.login.options.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PasskeysLoginOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.passkeys.login.options.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1PasskeysLoginOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.passkeys.login.options.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.passkeys.login.options.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.passkeys.login.options.post>[0]
            options?: Parameters<typeof client.api.v1.passkeys.login.options.post>[1]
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
  const mutationDefaults = getPostApiV1PasskeysLoginOptionsMutationOptions<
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

export function getApiV1SettingsPasskeysQueryKey() {
  return ['api', '/api/v1/settings/passkeys'] as const
}

export function getApiV1SettingsPasskeysQueryOptions(
  options: Parameters<typeof client.api.v1.settings.passkeys.get>[0],
) {
  return {
    queryKey: getApiV1SettingsPasskeysQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.settings.passkeys.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1SettingsPasskeys<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.settings.passkeys.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.settings.passkeys.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.settings.passkeys.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.settings.passkeys.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1SettingsPasskeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.settings.passkeys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1SettingsPasskeysQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.settings.passkeys.get({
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

export function getPostApiV1SettingsPasskeysMutationKey() {
  return ['api', '/api/v1/settings/passkeys', 'POST'] as const
}

export function getPostApiV1SettingsPasskeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.settings.passkeys.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.settings.passkeys.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.settings.passkeys.post>[0]
      options: Parameters<typeof client.api.v1.settings.passkeys.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SettingsPasskeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.settings.passkeys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SettingsPasskeys<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.settings.passkeys.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.settings.passkeys.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.settings.passkeys.post>[0]
            options: Parameters<typeof client.api.v1.settings.passkeys.post>[1]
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
  const mutationDefaults = getPostApiV1SettingsPasskeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1SettingsPasskeysOptionsMutationKey() {
  return ['api', '/api/v1/settings/passkeys/options', 'POST'] as const
}

export function getPostApiV1SettingsPasskeysOptionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.settings.passkeys.options.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.settings.passkeys.options.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.settings.passkeys.options.post>[0]
      options: Parameters<typeof client.api.v1.settings.passkeys.options.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SettingsPasskeysOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.settings.passkeys.options.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SettingsPasskeysOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.settings.passkeys.options.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.settings.passkeys.options.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.settings.passkeys.options.post>[0]
            options: Parameters<typeof client.api.v1.settings.passkeys.options.post>[1]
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
  const mutationDefaults = getPostApiV1SettingsPasskeysOptionsMutationOptions<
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

export function getDeleteApiV1SettingsPasskeysPasskeyMutationKey() {
  return ['api', '/api/v1/settings/passkeys/{passkey}', 'DELETE'] as const
}

export function getDeleteApiV1SettingsPasskeysPasskeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.settings.passkeys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.settings.passkeys>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.settings.passkeys>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.settings.passkeys>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.settings.passkeys>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1SettingsPasskeysPasskeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.settings
        .passkeys(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1SettingsPasskeysPasskey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.settings.passkeys>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.settings.passkeys>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.settings.passkeys>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.settings.passkeys>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.settings.passkeys>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1SettingsPasskeysPasskeyMutationOptions<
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

export function getPostApiV1RefreshMutationKey() {
  return ['api', '/api/v1/refresh', 'POST'] as const
}

export function getPostApiV1RefreshMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.refresh.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.refresh.post>[0]
      options: Parameters<typeof client.api.v1.refresh.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.refresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Refresh<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.refresh.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.refresh.post>[0]
            options: Parameters<typeof client.api.v1.refresh.post>[1]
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
  const mutationDefaults = getPostApiV1RefreshMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1YodleeRefreshMutationKey() {
  return ['api', '/api/v1/yodlee/refresh', 'POST'] as const
}

export function getPostApiV1YodleeRefreshMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.yodlee.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.yodlee.refresh.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.yodlee.refresh.post>[0]
      options: Parameters<typeof client.api.v1.yodlee.refresh.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1YodleeRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.yodlee.refresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1YodleeRefresh<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.yodlee.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.yodlee.refresh.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.yodlee.refresh.post>[0]
            options: Parameters<typeof client.api.v1.yodlee.refresh.post>[1]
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
  const mutationDefaults = getPostApiV1YodleeRefreshMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1BankIntegrationsQueryKey(
  options: Parameters<typeof client.api.v1.bank_integrations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/bank_integrations', keyArgs] as const
}

export function getApiV1BankIntegrationsQueryOptions(
  options: Parameters<typeof client.api.v1.bank_integrations.get>[0],
) {
  return {
    queryKey: getApiV1BankIntegrationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.bank_integrations.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1BankIntegrations<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.bank_integrations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.bank_integrations.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.bank_integrations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.bank_integrations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1BankIntegrationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.bank_integrations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1BankIntegrationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.bank_integrations.get({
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

export function getPostApiV1BankIntegrationsMutationKey() {
  return ['api', '/api/v1/bank_integrations', 'POST'] as const
}

export function getPostApiV1BankIntegrationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.bank_integrations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.bank_integrations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.bank_integrations.post>[0]
      options: Parameters<typeof client.api.v1.bank_integrations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1BankIntegrationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.bank_integrations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1BankIntegrations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.bank_integrations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.bank_integrations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.bank_integrations.post>[0]
            options: Parameters<typeof client.api.v1.bank_integrations.post>[1]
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
  const mutationDefaults = getPostApiV1BankIntegrationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1BankIntegrationsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.bank_integrations>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.bank_integrations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/bank_integrations/{id}', toValue(params), keyArgs] as const
}

export function getApiV1BankIntegrationsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.bank_integrations>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.bank_integrations>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1BankIntegrationsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .bank_integrations(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1BankIntegrationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_integrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_integrations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.bank_integrations>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_integrations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_integrations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1BankIntegrationsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.bank_integrations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1BankIntegrationsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .bank_integrations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1BankIntegrationsIdMutationKey() {
  return ['api', '/api/v1/bank_integrations/{id}', 'PUT'] as const
}

export function getPutApiV1BankIntegrationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_integrations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.bank_integrations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_integrations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.bank_integrations>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.bank_integrations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1BankIntegrationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .bank_integrations(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1BankIntegrationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_integrations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.bank_integrations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_integrations>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.bank_integrations>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.bank_integrations>['put']>[1]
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
  const mutationDefaults = getPutApiV1BankIntegrationsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV1BankIntegrationsIdMutationKey() {
  return ['api', '/api/v1/bank_integrations/{id}', 'DELETE'] as const
}

export function getDeleteApiV1BankIntegrationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_integrations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.bank_integrations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_integrations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.bank_integrations>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.bank_integrations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1BankIntegrationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .bank_integrations(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1BankIntegrationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_integrations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.bank_integrations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_integrations>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.bank_integrations>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.bank_integrations>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1BankIntegrationsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1BankIntegrationsIdEditQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.bank_integrations>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.bank_integrations>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/bank_integrations/{id}/edit', toValue(params), keyArgs] as const
}

export function getApiV1BankIntegrationsIdEditQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.bank_integrations>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.bank_integrations>['edit']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1BankIntegrationsIdEditQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .bank_integrations(toValue(params))
        .edit.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1BankIntegrationsIdEdit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_integrations>['edit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_integrations>['edit']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.bank_integrations>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_integrations>['edit']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_integrations>['edit']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1BankIntegrationsIdEditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.bank_integrations>['edit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1BankIntegrationsIdEditQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .bank_integrations(toValue(params))
          .edit.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1BankIntegrationsCreateQueryKey(
  options: Parameters<typeof client.api.v1.bank_integrations.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/bank_integrations/create', keyArgs] as const
}

export function getApiV1BankIntegrationsCreateQueryOptions(
  options: Parameters<typeof client.api.v1.bank_integrations.create.get>[0],
) {
  return {
    queryKey: getApiV1BankIntegrationsCreateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.bank_integrations.create.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1BankIntegrationsCreate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.bank_integrations.create.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.bank_integrations.create.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.bank_integrations.create.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.bank_integrations.create.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1BankIntegrationsCreateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.bank_integrations.create.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1BankIntegrationsCreateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.bank_integrations.create.get({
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

export function getPostApiV1BankIntegrationsBulkMutationKey() {
  return ['api', '/api/v1/bank_integrations/bulk', 'POST'] as const
}

export function getPostApiV1BankIntegrationsBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.bank_integrations.bulk.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.bank_integrations.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.bank_integrations.bulk.post>[0]
      options: Parameters<typeof client.api.v1.bank_integrations.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1BankIntegrationsBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.bank_integrations.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1BankIntegrationsBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.bank_integrations.bulk.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.bank_integrations.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.bank_integrations.bulk.post>[0]
            options: Parameters<typeof client.api.v1.bank_integrations.bulk.post>[1]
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
  const mutationDefaults = getPostApiV1BankIntegrationsBulkMutationOptions<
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

export function getPostApiV1BankIntegrationsRefreshAccountsMutationKey() {
  return ['api', '/api/v1/bank_integrations/refresh_accounts', 'POST'] as const
}

export function getPostApiV1BankIntegrationsRefreshAccountsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.bank_integrations.refresh_accounts.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.bank_integrations.refresh_accounts.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.bank_integrations.refresh_accounts.post>[0]
      options: Parameters<typeof client.api.v1.bank_integrations.refresh_accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1BankIntegrationsRefreshAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.bank_integrations.refresh_accounts.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1BankIntegrationsRefreshAccounts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.bank_integrations.refresh_accounts.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.bank_integrations.refresh_accounts.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.bank_integrations.refresh_accounts.post>[0]
            options: Parameters<typeof client.api.v1.bank_integrations.refresh_accounts.post>[1]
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
  const mutationDefaults = getPostApiV1BankIntegrationsRefreshAccountsMutationOptions<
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

export function getPostApiV1BankIntegrationsRemoveAccountAccIdMutationKey() {
  return ['api', '/api/v1/bank_integrations/remove_account/{acc_id}', 'POST'] as const
}

export function getPostApiV1BankIntegrationsRemoveAccountAccIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.bank_integrations.remove_account>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.bank_integrations.remove_account>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.bank_integrations.remove_account>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.v1.bank_integrations.remove_account>['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.v1.bank_integrations.remove_account>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1BankIntegrationsRemoveAccountAccIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.bank_integrations
        .remove_account(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1BankIntegrationsRemoveAccountAccId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.bank_integrations.remove_account>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.bank_integrations.remove_account>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.bank_integrations.remove_account>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.v1.bank_integrations.remove_account>['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.bank_integrations.remove_account>['post']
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
  const mutationDefaults = getPostApiV1BankIntegrationsRemoveAccountAccIdMutationOptions<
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

export function getPostApiV1BankIntegrationsGetTransactionsAccIdMutationKey() {
  return ['api', '/api/v1/bank_integrations/get_transactions/{acc_id}', 'POST'] as const
}

export function getPostApiV1BankIntegrationsGetTransactionsAccIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.bank_integrations.get_transactions>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.bank_integrations.get_transactions>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.bank_integrations.get_transactions>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.v1.bank_integrations.get_transactions>['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.v1.bank_integrations.get_transactions>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1BankIntegrationsGetTransactionsAccIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.bank_integrations
        .get_transactions(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1BankIntegrationsGetTransactionsAccId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.bank_integrations.get_transactions>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.bank_integrations.get_transactions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.bank_integrations.get_transactions>['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.v1.bank_integrations.get_transactions>['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.bank_integrations.get_transactions>['post']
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
  const mutationDefaults = getPostApiV1BankIntegrationsGetTransactionsAccIdMutationOptions<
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

export function getApiV1BankTransactionsQueryKey(
  options: Parameters<typeof client.api.v1.bank_transactions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/bank_transactions', keyArgs] as const
}

export function getApiV1BankTransactionsQueryOptions(
  options: Parameters<typeof client.api.v1.bank_transactions.get>[0],
) {
  return {
    queryKey: getApiV1BankTransactionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.bank_transactions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1BankTransactions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.bank_transactions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.bank_transactions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.bank_transactions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.bank_transactions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1BankTransactionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.bank_transactions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1BankTransactionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.bank_transactions.get({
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

export function getPostApiV1BankTransactionsMutationKey() {
  return ['api', '/api/v1/bank_transactions', 'POST'] as const
}

export function getPostApiV1BankTransactionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.bank_transactions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.bank_transactions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.bank_transactions.post>[0]
      options: Parameters<typeof client.api.v1.bank_transactions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1BankTransactionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.bank_transactions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1BankTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.bank_transactions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.bank_transactions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.bank_transactions.post>[0]
            options: Parameters<typeof client.api.v1.bank_transactions.post>[1]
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
  const mutationDefaults = getPostApiV1BankTransactionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1BankTransactionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.bank_transactions>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.bank_transactions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/bank_transactions/{id}', toValue(params), keyArgs] as const
}

export function getApiV1BankTransactionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.bank_transactions>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.bank_transactions>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1BankTransactionsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .bank_transactions(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1BankTransactionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transactions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transactions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.bank_transactions>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transactions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transactions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1BankTransactionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.bank_transactions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1BankTransactionsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .bank_transactions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1BankTransactionsIdMutationKey() {
  return ['api', '/api/v1/bank_transactions/{id}', 'PUT'] as const
}

export function getPutApiV1BankTransactionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transactions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.bank_transactions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transactions>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.bank_transactions>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.bank_transactions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1BankTransactionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .bank_transactions(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1BankTransactionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transactions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.bank_transactions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transactions>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.bank_transactions>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.bank_transactions>['put']>[1]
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
  const mutationDefaults = getPutApiV1BankTransactionsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV1BankTransactionsIdMutationKey() {
  return ['api', '/api/v1/bank_transactions/{id}', 'DELETE'] as const
}

export function getDeleteApiV1BankTransactionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transactions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.bank_transactions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transactions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.bank_transactions>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.bank_transactions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1BankTransactionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .bank_transactions(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1BankTransactionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transactions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.bank_transactions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transactions>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.bank_transactions>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.bank_transactions>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1BankTransactionsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1BankTransactionsIdEditQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.bank_transactions>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.bank_transactions>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/bank_transactions/{id}/edit', toValue(params), keyArgs] as const
}

export function getApiV1BankTransactionsIdEditQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.bank_transactions>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.bank_transactions>['edit']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1BankTransactionsIdEditQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .bank_transactions(toValue(params))
        .edit.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1BankTransactionsIdEdit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transactions>['edit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transactions>['edit']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.bank_transactions>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transactions>['edit']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transactions>['edit']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1BankTransactionsIdEditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.bank_transactions>['edit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1BankTransactionsIdEditQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .bank_transactions(toValue(params))
          .edit.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1BankTransactionsCreateQueryKey(
  options: Parameters<typeof client.api.v1.bank_transactions.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/bank_transactions/create', keyArgs] as const
}

export function getApiV1BankTransactionsCreateQueryOptions(
  options: Parameters<typeof client.api.v1.bank_transactions.create.get>[0],
) {
  return {
    queryKey: getApiV1BankTransactionsCreateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.bank_transactions.create.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1BankTransactionsCreate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.bank_transactions.create.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.bank_transactions.create.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.bank_transactions.create.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.bank_transactions.create.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1BankTransactionsCreateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.bank_transactions.create.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1BankTransactionsCreateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.bank_transactions.create.get({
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

export function getPostApiV1BankTransactionsBulkMutationKey() {
  return ['api', '/api/v1/bank_transactions/bulk', 'POST'] as const
}

export function getPostApiV1BankTransactionsBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.bank_transactions.bulk.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.bank_transactions.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.bank_transactions.bulk.post>[0]
      options: Parameters<typeof client.api.v1.bank_transactions.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1BankTransactionsBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.bank_transactions.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1BankTransactionsBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.bank_transactions.bulk.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.bank_transactions.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.bank_transactions.bulk.post>[0]
            options: Parameters<typeof client.api.v1.bank_transactions.bulk.post>[1]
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
  const mutationDefaults = getPostApiV1BankTransactionsBulkMutationOptions<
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

export function getPostApiV1BankTransactionsMatchMutationKey() {
  return ['api', '/api/v1/bank_transactions/match', 'POST'] as const
}

export function getPostApiV1BankTransactionsMatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.bank_transactions.match.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.bank_transactions.match.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.bank_transactions.match.post>[0]
      options: Parameters<typeof client.api.v1.bank_transactions.match.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1BankTransactionsMatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.bank_transactions.match.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1BankTransactionsMatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.bank_transactions.match.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.bank_transactions.match.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.bank_transactions.match.post>[0]
            options: Parameters<typeof client.api.v1.bank_transactions.match.post>[1]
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
  const mutationDefaults = getPostApiV1BankTransactionsMatchMutationOptions<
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

export function getApiV1BankTransactionRulesQueryKey(
  options: Parameters<typeof client.api.v1.bank_transaction_rules.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/bank_transaction_rules', keyArgs] as const
}

export function getApiV1BankTransactionRulesQueryOptions(
  options: Parameters<typeof client.api.v1.bank_transaction_rules.get>[0],
) {
  return {
    queryKey: getApiV1BankTransactionRulesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.bank_transaction_rules.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1BankTransactionRules<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.bank_transaction_rules.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.bank_transaction_rules.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.bank_transaction_rules.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.bank_transaction_rules.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1BankTransactionRulesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.bank_transaction_rules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1BankTransactionRulesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.bank_transaction_rules.get({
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

export function getPostApiV1BankTransactionRulesMutationKey() {
  return ['api', '/api/v1/bank_transaction_rules', 'POST'] as const
}

export function getPostApiV1BankTransactionRulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.bank_transaction_rules.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.bank_transaction_rules.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.bank_transaction_rules.post>[0]
      options: Parameters<typeof client.api.v1.bank_transaction_rules.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1BankTransactionRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.bank_transaction_rules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1BankTransactionRules<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.bank_transaction_rules.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.bank_transaction_rules.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.bank_transaction_rules.post>[0]
            options: Parameters<typeof client.api.v1.bank_transaction_rules.post>[1]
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
  const mutationDefaults = getPostApiV1BankTransactionRulesMutationOptions<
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

export function getApiV1BankTransactionRulesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.bank_transaction_rules>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.bank_transaction_rules>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/bank_transaction_rules/{id}', toValue(params), keyArgs] as const
}

export function getApiV1BankTransactionRulesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.bank_transaction_rules>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.bank_transaction_rules>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1BankTransactionRulesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .bank_transaction_rules(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1BankTransactionRulesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transaction_rules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transaction_rules>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.bank_transaction_rules>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transaction_rules>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transaction_rules>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1BankTransactionRulesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.bank_transaction_rules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1BankTransactionRulesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .bank_transaction_rules(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1BankTransactionRulesIdMutationKey() {
  return ['api', '/api/v1/bank_transaction_rules/{id}', 'PUT'] as const
}

export function getPutApiV1BankTransactionRulesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transaction_rules>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.bank_transaction_rules>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transaction_rules>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.bank_transaction_rules>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.bank_transaction_rules>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1BankTransactionRulesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .bank_transaction_rules(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1BankTransactionRulesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transaction_rules>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.bank_transaction_rules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transaction_rules>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.bank_transaction_rules>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.bank_transaction_rules>['put']>[1]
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
  const mutationDefaults = getPutApiV1BankTransactionRulesIdMutationOptions<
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

export function getDeleteApiV1BankTransactionRulesIdMutationKey() {
  return ['api', '/api/v1/bank_transaction_rules/{id}', 'DELETE'] as const
}

export function getDeleteApiV1BankTransactionRulesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transaction_rules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.bank_transaction_rules>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transaction_rules>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.bank_transaction_rules>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.bank_transaction_rules>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1BankTransactionRulesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .bank_transaction_rules(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1BankTransactionRulesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transaction_rules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.bank_transaction_rules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transaction_rules>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.bank_transaction_rules>['delete']>[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.bank_transaction_rules>['delete']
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
  const mutationDefaults = getDeleteApiV1BankTransactionRulesIdMutationOptions<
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

export function getApiV1BankTransactionRulesIdEditQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.bank_transaction_rules>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.bank_transaction_rules>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/bank_transaction_rules/{id}/edit', toValue(params), keyArgs] as const
}

export function getApiV1BankTransactionRulesIdEditQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.bank_transaction_rules>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.bank_transaction_rules>['edit']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1BankTransactionRulesIdEditQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .bank_transaction_rules(toValue(params))
        .edit.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1BankTransactionRulesIdEdit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transaction_rules>['edit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.bank_transaction_rules>['edit']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.bank_transaction_rules>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.bank_transaction_rules>['edit']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.bank_transaction_rules>['edit']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1BankTransactionRulesIdEditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.bank_transaction_rules>['edit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1BankTransactionRulesIdEditQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .bank_transaction_rules(toValue(params))
          .edit.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1BankTransactionRulesCreateQueryKey(
  options: Parameters<typeof client.api.v1.bank_transaction_rules.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/bank_transaction_rules/create', keyArgs] as const
}

export function getApiV1BankTransactionRulesCreateQueryOptions(
  options: Parameters<typeof client.api.v1.bank_transaction_rules.create.get>[0],
) {
  return {
    queryKey: getApiV1BankTransactionRulesCreateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.bank_transaction_rules.create.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1BankTransactionRulesCreate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.bank_transaction_rules.create.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.bank_transaction_rules.create.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.bank_transaction_rules.create.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.bank_transaction_rules.create.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1BankTransactionRulesCreateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.bank_transaction_rules.create.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1BankTransactionRulesCreateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.bank_transaction_rules.create.get({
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

export function getPostApiV1BankTransactionRulesBulkMutationKey() {
  return ['api', '/api/v1/bank_transaction_rules/bulk', 'POST'] as const
}

export function getPostApiV1BankTransactionRulesBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.bank_transaction_rules.bulk.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.bank_transaction_rules.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.bank_transaction_rules.bulk.post>[0]
      options: Parameters<typeof client.api.v1.bank_transaction_rules.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1BankTransactionRulesBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.bank_transaction_rules.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1BankTransactionRulesBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.bank_transaction_rules.bulk.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.bank_transaction_rules.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.bank_transaction_rules.bulk.post>[0]
            options: Parameters<typeof client.api.v1.bank_transaction_rules.bulk.post>[1]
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
  const mutationDefaults = getPostApiV1BankTransactionRulesBulkMutationOptions<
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

export function getPostApiV1ChartsTotalsMutationKey() {
  return ['api', '/api/v1/charts/totals', 'POST'] as const
}

export function getPostApiV1ChartsTotalsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.charts.totals.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.charts.totals.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.charts.totals.post>[0]
      options: Parameters<typeof client.api.v1.charts.totals.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChartsTotalsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.charts.totals.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ChartsTotals<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.charts.totals.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.charts.totals.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.charts.totals.post>[0]
            options: Parameters<typeof client.api.v1.charts.totals.post>[1]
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
  const mutationDefaults = getPostApiV1ChartsTotalsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ChartsTotalsV2MutationKey() {
  return ['api', '/api/v1/charts/totals_v2', 'POST'] as const
}

export function getPostApiV1ChartsTotalsV2MutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.charts.totals_v2.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.charts.totals_v2.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.charts.totals_v2.post>[0]
      options: Parameters<typeof client.api.v1.charts.totals_v2.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChartsTotalsV2MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.charts.totals_v2.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ChartsTotalsV2<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.charts.totals_v2.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.charts.totals_v2.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.charts.totals_v2.post>[0]
            options: Parameters<typeof client.api.v1.charts.totals_v2.post>[1]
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
  const mutationDefaults = getPostApiV1ChartsTotalsV2MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ChartsChartSummaryV2MutationKey() {
  return ['api', '/api/v1/charts/chart_summary_v2', 'POST'] as const
}

export function getPostApiV1ChartsChartSummaryV2MutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.charts.chart_summary_v2.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.charts.chart_summary_v2.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.charts.chart_summary_v2.post>[0]
      options: Parameters<typeof client.api.v1.charts.chart_summary_v2.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChartsChartSummaryV2MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.charts.chart_summary_v2.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ChartsChartSummaryV2<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.charts.chart_summary_v2.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.charts.chart_summary_v2.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.charts.chart_summary_v2.post>[0]
            options: Parameters<typeof client.api.v1.charts.chart_summary_v2.post>[1]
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
  const mutationDefaults = getPostApiV1ChartsChartSummaryV2MutationOptions<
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

export function getPostApiV1ChartsCalculatedFieldsMutationKey() {
  return ['api', '/api/v1/charts/calculated_fields', 'POST'] as const
}

export function getPostApiV1ChartsCalculatedFieldsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.charts.calculated_fields.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.charts.calculated_fields.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.charts.calculated_fields.post>[0]
      options: Parameters<typeof client.api.v1.charts.calculated_fields.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChartsCalculatedFieldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.charts.calculated_fields.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ChartsCalculatedFields<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.charts.calculated_fields.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.charts.calculated_fields.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.charts.calculated_fields.post>[0]
            options: Parameters<typeof client.api.v1.charts.calculated_fields.post>[1]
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
  const mutationDefaults = getPostApiV1ChartsCalculatedFieldsMutationOptions<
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

export function getApiV1ClientGatewayTokensQueryKey(
  options: Parameters<typeof client.api.v1.client_gateway_tokens.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/client_gateway_tokens', keyArgs] as const
}

export function getApiV1ClientGatewayTokensQueryOptions(
  options: Parameters<typeof client.api.v1.client_gateway_tokens.get>[0],
) {
  return {
    queryKey: getApiV1ClientGatewayTokensQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.client_gateway_tokens.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ClientGatewayTokens<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.client_gateway_tokens.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.client_gateway_tokens.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.client_gateway_tokens.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.client_gateway_tokens.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ClientGatewayTokensQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.client_gateway_tokens.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ClientGatewayTokensQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.client_gateway_tokens.get({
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

export function getPostApiV1ClientGatewayTokensMutationKey() {
  return ['api', '/api/v1/client_gateway_tokens', 'POST'] as const
}

export function getPostApiV1ClientGatewayTokensMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.client_gateway_tokens.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.client_gateway_tokens.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.client_gateway_tokens.post>[0]
      options: Parameters<typeof client.api.v1.client_gateway_tokens.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ClientGatewayTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.client_gateway_tokens.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ClientGatewayTokens<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.client_gateway_tokens.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.client_gateway_tokens.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.client_gateway_tokens.post>[0]
            options: Parameters<typeof client.api.v1.client_gateway_tokens.post>[1]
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
  const mutationDefaults = getPostApiV1ClientGatewayTokensMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ClientGatewayTokensIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.client_gateway_tokens>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.client_gateway_tokens>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/client_gateway_tokens/{id}', toValue(params), keyArgs] as const
}

export function getApiV1ClientGatewayTokensIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.client_gateway_tokens>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.client_gateway_tokens>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ClientGatewayTokensIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .client_gateway_tokens(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ClientGatewayTokensId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.client_gateway_tokens>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.client_gateway_tokens>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.client_gateway_tokens>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.client_gateway_tokens>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.client_gateway_tokens>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ClientGatewayTokensIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.client_gateway_tokens>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1ClientGatewayTokensIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .client_gateway_tokens(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1ClientGatewayTokensIdMutationKey() {
  return ['api', '/api/v1/client_gateway_tokens/{id}', 'PUT'] as const
}

export function getPutApiV1ClientGatewayTokensIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.client_gateway_tokens>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.client_gateway_tokens>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.client_gateway_tokens>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.client_gateway_tokens>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.client_gateway_tokens>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ClientGatewayTokensIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .client_gateway_tokens(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1ClientGatewayTokensId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.client_gateway_tokens>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.client_gateway_tokens>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.client_gateway_tokens>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.client_gateway_tokens>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.client_gateway_tokens>['put']>[1]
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
  const mutationDefaults = getPutApiV1ClientGatewayTokensIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV1ClientGatewayTokensIdMutationKey() {
  return ['api', '/api/v1/client_gateway_tokens/{id}', 'DELETE'] as const
}

export function getDeleteApiV1ClientGatewayTokensIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.client_gateway_tokens>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.client_gateway_tokens>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.client_gateway_tokens>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.client_gateway_tokens>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.client_gateway_tokens>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ClientGatewayTokensIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .client_gateway_tokens(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1ClientGatewayTokensId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.client_gateway_tokens>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.client_gateway_tokens>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.client_gateway_tokens>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.client_gateway_tokens>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.client_gateway_tokens>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1ClientGatewayTokensIdMutationOptions<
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

export function getApiV1ClientGatewayTokensIdEditQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.client_gateway_tokens>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.client_gateway_tokens>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/client_gateway_tokens/{id}/edit', toValue(params), keyArgs] as const
}

export function getApiV1ClientGatewayTokensIdEditQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.client_gateway_tokens>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.client_gateway_tokens>['edit']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ClientGatewayTokensIdEditQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .client_gateway_tokens(toValue(params))
        .edit.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ClientGatewayTokensIdEdit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.client_gateway_tokens>['edit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.client_gateway_tokens>['edit']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.client_gateway_tokens>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.client_gateway_tokens>['edit']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.client_gateway_tokens>['edit']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ClientGatewayTokensIdEditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.client_gateway_tokens>['edit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1ClientGatewayTokensIdEditQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .client_gateway_tokens(toValue(params))
          .edit.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1ClientGatewayTokensCreateQueryKey(
  options: Parameters<typeof client.api.v1.client_gateway_tokens.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/client_gateway_tokens/create', keyArgs] as const
}

export function getApiV1ClientGatewayTokensCreateQueryOptions(
  options: Parameters<typeof client.api.v1.client_gateway_tokens.create.get>[0],
) {
  return {
    queryKey: getApiV1ClientGatewayTokensCreateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.client_gateway_tokens.create.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ClientGatewayTokensCreate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.client_gateway_tokens.create.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.client_gateway_tokens.create.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.client_gateway_tokens.create.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.client_gateway_tokens.create.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ClientGatewayTokensCreateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.client_gateway_tokens.create.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ClientGatewayTokensCreateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.client_gateway_tokens.create.get({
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

export function getApiV1CompaniesQueryKey(
  options: Parameters<typeof client.api.v1.companies.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/companies', keyArgs] as const
}

export function getApiV1CompaniesQueryOptions(
  options: Parameters<typeof client.api.v1.companies.get>[0],
) {
  return {
    queryKey: getApiV1CompaniesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.companies.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Companies<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.companies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.companies.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.companies.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.companies.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1CompaniesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.companies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1CompaniesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.companies.get({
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

export function getPostApiV1CompaniesMutationKey() {
  return ['api', '/api/v1/companies', 'POST'] as const
}

export function getPostApiV1CompaniesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.companies.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.companies.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.companies.post>[0]
      options: Parameters<typeof client.api.v1.companies.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CompaniesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.companies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Companies<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.companies.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.companies.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.companies.post>[0]
            options: Parameters<typeof client.api.v1.companies.post>[1]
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
  const mutationDefaults = getPostApiV1CompaniesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1CompaniesCreateQueryKey(
  options: Parameters<typeof client.api.v1.companies.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/companies/create', keyArgs] as const
}

export function getApiV1CompaniesCreateQueryOptions(
  options: Parameters<typeof client.api.v1.companies.create.get>[0],
) {
  return {
    queryKey: getApiV1CompaniesCreateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.companies.create.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CompaniesCreate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.companies.create.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.companies.create.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.companies.create.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.companies.create.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CompaniesCreateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.companies.create.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1CompaniesCreateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.companies.create.get({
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

export function getApiV1CompaniesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.companies>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.companies>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/companies/{id}', toValue(params), keyArgs] as const
}

export function getApiV1CompaniesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.companies>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.companies>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1CompaniesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .companies(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CompaniesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.companies>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CompaniesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.companies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1CompaniesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .companies(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1CompaniesIdMutationKey() {
  return ['api', '/api/v1/companies/{id}', 'PUT'] as const
}

export function getPutApiV1CompaniesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.companies>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.companies>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.companies>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1CompaniesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.companies(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1CompaniesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.companies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.companies>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.companies>['put']>[1]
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
  const mutationDefaults = getPutApiV1CompaniesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1CompaniesIdMutationKey() {
  return ['api', '/api/v1/companies/{id}', 'DELETE'] as const
}

export function getDeleteApiV1CompaniesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.companies>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.companies>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.companies>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1CompaniesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.companies(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1CompaniesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.companies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.companies>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.companies>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1CompaniesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1CompaniesIdEditQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.companies>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.companies>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/companies/{id}/edit', toValue(params), keyArgs] as const
}

export function getApiV1CompaniesIdEditQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.companies>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.companies>['edit']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1CompaniesIdEditQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .companies(toValue(params))
        .edit.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CompaniesIdEdit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['edit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['edit']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.companies>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['edit']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['edit']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CompaniesIdEditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.companies>['edit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1CompaniesIdEditQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .companies(toValue(params))
          .edit.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1CompaniesIdUploadMutationKey() {
  return ['api', '/api/v1/companies/{id}/upload', 'POST'] as const
}

export function getPostApiV1CompaniesIdUploadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.companies>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['upload']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.companies>['upload']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.companies>['upload']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CompaniesIdUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .companies(toValue(params))
        .upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1CompaniesIdUpload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.companies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['upload']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.companies>['upload']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.companies>['upload']['post']>[1]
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
  const mutationDefaults = getPostApiV1CompaniesIdUploadMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1CompaniesCompanyDefaultMutationKey() {
  return ['api', '/api/v1/companies/{company}/default', 'POST'] as const
}

export function getPostApiV1CompaniesCompanyDefaultMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['default']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.companies>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['default']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.companies>['default']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.companies>['default']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CompaniesCompanyDefaultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .companies(toValue(params))
        .default.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1CompaniesCompanyDefault<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['default']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.companies>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['default']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.companies>['default']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.companies>['default']['post']>[1]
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
  const mutationDefaults = getPostApiV1CompaniesCompanyDefaultMutationOptions<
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

export function getPostApiV1CompaniesCurrentMutationKey() {
  return ['api', '/api/v1/companies/current', 'POST'] as const
}

export function getPostApiV1CompaniesCurrentMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.companies.current.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.companies.current.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.companies.current.post>[0]
      options: Parameters<typeof client.api.v1.companies.current.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CompaniesCurrentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.companies.current.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1CompaniesCurrent<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.companies.current.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.companies.current.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.companies.current.post>[0]
            options: Parameters<typeof client.api.v1.companies.current.post>[1]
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
  const mutationDefaults = getPostApiV1CompaniesCurrentMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1CompanyGatewaysQueryKey(
  options: Parameters<typeof client.api.v1.company_gateways.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/company_gateways', keyArgs] as const
}

export function getApiV1CompanyGatewaysQueryOptions(
  options: Parameters<typeof client.api.v1.company_gateways.get>[0],
) {
  return {
    queryKey: getApiV1CompanyGatewaysQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.company_gateways.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CompanyGateways<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.company_gateways.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.company_gateways.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.company_gateways.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.company_gateways.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CompanyGatewaysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.company_gateways.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1CompanyGatewaysQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.company_gateways.get({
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

export function getPostApiV1CompanyGatewaysMutationKey() {
  return ['api', '/api/v1/company_gateways', 'POST'] as const
}

export function getPostApiV1CompanyGatewaysMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.company_gateways.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.company_gateways.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.company_gateways.post>[0]
      options: Parameters<typeof client.api.v1.company_gateways.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CompanyGatewaysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.company_gateways.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1CompanyGateways<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.company_gateways.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.company_gateways.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.company_gateways.post>[0]
            options: Parameters<typeof client.api.v1.company_gateways.post>[1]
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
  const mutationDefaults = getPostApiV1CompanyGatewaysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1CompanyGatewaysCreateQueryKey(
  options: Parameters<typeof client.api.v1.company_gateways.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/company_gateways/create', keyArgs] as const
}

export function getApiV1CompanyGatewaysCreateQueryOptions(
  options: Parameters<typeof client.api.v1.company_gateways.create.get>[0],
) {
  return {
    queryKey: getApiV1CompanyGatewaysCreateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.company_gateways.create.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CompanyGatewaysCreate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.company_gateways.create.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.company_gateways.create.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.company_gateways.create.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.company_gateways.create.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CompanyGatewaysCreateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.company_gateways.create.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1CompanyGatewaysCreateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.company_gateways.create.get({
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

export function getApiV1CompanyGatewaysIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company_gateways>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.company_gateways>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/company_gateways/{id}', toValue(params), keyArgs] as const
}

export function getApiV1CompanyGatewaysIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company_gateways>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.company_gateways>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1CompanyGatewaysIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .company_gateways(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CompanyGatewaysId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company_gateways>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company_gateways>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company_gateways>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.company_gateways>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.company_gateways>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CompanyGatewaysIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.company_gateways>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1CompanyGatewaysIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .company_gateways(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1CompanyGatewaysIdMutationKey() {
  return ['api', '/api/v1/company_gateways/{id}', 'PUT'] as const
}

export function getPutApiV1CompanyGatewaysIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company_gateways>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company_gateways>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.company_gateways>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.company_gateways>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.company_gateways>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1CompanyGatewaysIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .company_gateways(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1CompanyGatewaysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company_gateways>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company_gateways>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.company_gateways>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.company_gateways>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.company_gateways>['put']>[1]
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
  const mutationDefaults = getPutApiV1CompanyGatewaysIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV1CompanyGatewaysIdMutationKey() {
  return ['api', '/api/v1/company_gateways/{id}', 'DELETE'] as const
}

export function getDeleteApiV1CompanyGatewaysIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company_gateways>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company_gateways>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.company_gateways>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.company_gateways>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.company_gateways>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1CompanyGatewaysIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .company_gateways(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1CompanyGatewaysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company_gateways>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company_gateways>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.company_gateways>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.company_gateways>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.company_gateways>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1CompanyGatewaysIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1CompanyGatewaysIdEditQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company_gateways>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.company_gateways>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/company_gateways/{id}/edit', toValue(params), keyArgs] as const
}

export function getApiV1CompanyGatewaysIdEditQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company_gateways>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.company_gateways>['edit']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1CompanyGatewaysIdEditQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .company_gateways(toValue(params))
        .edit.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CompanyGatewaysIdEdit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company_gateways>['edit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company_gateways>['edit']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company_gateways>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.company_gateways>['edit']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.company_gateways>['edit']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CompanyGatewaysIdEditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.company_gateways>['edit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1CompanyGatewaysIdEditQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .company_gateways(toValue(params))
          .edit.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1CompanyGatewaysBulkMutationKey() {
  return ['api', '/api/v1/company_gateways/bulk', 'POST'] as const
}

export function getPostApiV1CompanyGatewaysBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.company_gateways.bulk.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.company_gateways.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.company_gateways.bulk.post>[0]
      options: Parameters<typeof client.api.v1.company_gateways.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CompanyGatewaysBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.company_gateways.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1CompanyGatewaysBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.company_gateways.bulk.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.company_gateways.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.company_gateways.bulk.post>[0]
            options: Parameters<typeof client.api.v1.company_gateways.bulk.post>[1]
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
  const mutationDefaults = getPostApiV1CompanyGatewaysBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1CompanyLedgerQueryKey(
  options: Parameters<typeof client.api.v1.company_ledger.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/company_ledger', keyArgs] as const
}

export function getApiV1CompanyLedgerQueryOptions(
  options: Parameters<typeof client.api.v1.company_ledger.get>[0],
) {
  return {
    queryKey: getApiV1CompanyLedgerQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.company_ledger.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CompanyLedger<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.company_ledger.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.company_ledger.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.company_ledger.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.company_ledger.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CompanyLedgerQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.company_ledger.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1CompanyLedgerQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.company_ledger.get({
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

export function getPostApiV1ConnectedAccountMutationKey() {
  return ['api', '/api/v1/connected_account', 'POST'] as const
}

export function getPostApiV1ConnectedAccountMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.connected_account.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.connected_account.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.connected_account.post>[0]
      options: Parameters<typeof client.api.v1.connected_account.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ConnectedAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.connected_account.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ConnectedAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.connected_account.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.connected_account.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.connected_account.post>[0]
            options: Parameters<typeof client.api.v1.connected_account.post>[1]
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
  const mutationDefaults = getPostApiV1ConnectedAccountMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1DesignsQueryKey(options: Parameters<typeof client.api.v1.designs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/designs', keyArgs] as const
}

export function getApiV1DesignsQueryOptions(
  options: Parameters<typeof client.api.v1.designs.get>[0],
) {
  return {
    queryKey: getApiV1DesignsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.designs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Designs<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.designs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.designs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.designs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.designs.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1DesignsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.designs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1DesignsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.designs.get({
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

export function getPostApiV1DesignsMutationKey() {
  return ['api', '/api/v1/designs', 'POST'] as const
}

export function getPostApiV1DesignsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.designs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.designs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.designs.post>[0]
      options: Parameters<typeof client.api.v1.designs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DesignsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.designs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Designs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.designs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.designs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.designs.post>[0]
            options: Parameters<typeof client.api.v1.designs.post>[1]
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
  const mutationDefaults = getPostApiV1DesignsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1DesignsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.designs>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.designs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/designs/{id}', toValue(params), keyArgs] as const
}

export function getApiV1DesignsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.designs>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.designs>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1DesignsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .designs(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1DesignsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.designs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.designs>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.designs>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.designs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.designs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1DesignsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.designs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1DesignsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .designs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1DesignsIdMutationKey() {
  return ['api', '/api/v1/designs/{id}', 'PUT'] as const
}

export function getPutApiV1DesignsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.designs>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.designs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.designs>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.designs>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.designs>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1DesignsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.designs(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1DesignsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.designs>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.designs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.designs>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.designs>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.designs>['put']>[1]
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
  const mutationDefaults = getPutApiV1DesignsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1DesignsIdMutationKey() {
  return ['api', '/api/v1/designs/{id}', 'DELETE'] as const
}

export function getDeleteApiV1DesignsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.designs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.designs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.designs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.designs>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.designs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1DesignsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.designs(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1DesignsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.designs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.designs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.designs>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.designs>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.designs>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1DesignsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1DesignsIdEditQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.designs>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.designs>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/designs/{id}/edit', toValue(params), keyArgs] as const
}

export function getApiV1DesignsIdEditQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.designs>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.designs>['edit']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1DesignsIdEditQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .designs(toValue(params))
        .edit.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1DesignsIdEdit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.designs>['edit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.designs>['edit']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.designs>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.designs>['edit']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.designs>['edit']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1DesignsIdEditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.designs>['edit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1DesignsIdEditQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .designs(toValue(params))
          .edit.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1DesignsCreateQueryKey(
  options: Parameters<typeof client.api.v1.designs.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/designs/create', keyArgs] as const
}

export function getApiV1DesignsCreateQueryOptions(
  options: Parameters<typeof client.api.v1.designs.create.get>[0],
) {
  return {
    queryKey: getApiV1DesignsCreateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.designs.create.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1DesignsCreate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.designs.create.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.designs.create.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.designs.create.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.designs.create.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1DesignsCreateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.designs.create.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1DesignsCreateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.designs.create.get({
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

export function getPostApiV1DesignsBulkMutationKey() {
  return ['api', '/api/v1/designs/bulk', 'POST'] as const
}

export function getPostApiV1DesignsBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.designs.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.designs.bulk.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.designs.bulk.post>[0]
      options: Parameters<typeof client.api.v1.designs.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DesignsBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.designs.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1DesignsBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.designs.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.designs.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.designs.bulk.post>[0]
            options: Parameters<typeof client.api.v1.designs.bulk.post>[1]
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
  const mutationDefaults = getPostApiV1DesignsBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1DocumentsQueryKey(
  options: Parameters<typeof client.api.v1.documents.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/documents', keyArgs] as const
}

export function getApiV1DocumentsQueryOptions(
  options: Parameters<typeof client.api.v1.documents.get>[0],
) {
  return {
    queryKey: getApiV1DocumentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.documents.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Documents<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.documents.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.documents.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.documents.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.documents.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1DocumentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.documents.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1DocumentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.documents.get({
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

export function getPostApiV1EmailsMutationKey() {
  return ['api', '/api/v1/emails', 'POST'] as const
}

export function getPostApiV1EmailsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.emails.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.emails.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.emails.post>[0]
      options: Parameters<typeof client.api.v1.emails.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1EmailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.emails.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Emails<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.emails.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.emails.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.emails.post>[0]
            options: Parameters<typeof client.api.v1.emails.post>[1]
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
  const mutationDefaults = getPostApiV1EmailsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ExpenseCategoriesQueryKey(
  options?: Parameters<typeof client.api.v1.expense_categories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/expense_categories', keyArgs] as const
}

export function getApiV1ExpenseCategoriesQueryOptions(
  options?: Parameters<typeof client.api.v1.expense_categories.get>[0],
) {
  return {
    queryKey: getApiV1ExpenseCategoriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.expense_categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ExpenseCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.expense_categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.expense_categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.expense_categories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.expense_categories.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ExpenseCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.expense_categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ExpenseCategoriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.expense_categories.get({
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

export function getPostApiV1ExpenseCategoriesMutationKey() {
  return ['api', '/api/v1/expense_categories', 'POST'] as const
}

export function getPostApiV1ExpenseCategoriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.expense_categories.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.expense_categories.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.expense_categories.post>[0]
      options: Parameters<typeof client.api.v1.expense_categories.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ExpenseCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.expense_categories.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ExpenseCategories<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.expense_categories.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.expense_categories.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.expense_categories.post>[0]
            options: Parameters<typeof client.api.v1.expense_categories.post>[1]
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
  const mutationDefaults = getPostApiV1ExpenseCategoriesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ExpenseCategoriesCreateQueryKey() {
  return ['api', '/api/v1/expense_categories/create'] as const
}

export function getApiV1ExpenseCategoriesCreateQueryOptions(
  options: Parameters<typeof client.api.v1.expense_categories.create.get>[0],
) {
  return {
    queryKey: getApiV1ExpenseCategoriesCreateQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.expense_categories.create.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ExpenseCategoriesCreate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.expense_categories.create.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.expense_categories.create.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.expense_categories.create.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.expense_categories.create.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ExpenseCategoriesCreateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.expense_categories.create.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ExpenseCategoriesCreateQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.expense_categories.create.get({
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

export function getApiV1ExpenseCategoriesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.expense_categories>[0]>,
) {
  return ['api', '/api/v1/expense_categories/{id}', toValue(params)] as const
}

export function getApiV1ExpenseCategoriesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.expense_categories>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.expense_categories>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ExpenseCategoriesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .expense_categories(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ExpenseCategoriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.expense_categories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.expense_categories>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.expense_categories>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.expense_categories>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.expense_categories>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ExpenseCategoriesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.expense_categories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1ExpenseCategoriesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .expense_categories(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1ExpenseCategoriesIdMutationKey() {
  return ['api', '/api/v1/expense_categories/{id}', 'PUT'] as const
}

export function getPutApiV1ExpenseCategoriesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.expense_categories>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.expense_categories>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.expense_categories>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.expense_categories>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.expense_categories>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ExpenseCategoriesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .expense_categories(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1ExpenseCategoriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.expense_categories>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.expense_categories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.expense_categories>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.expense_categories>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.expense_categories>['put']>[1]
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
  const mutationDefaults = getPutApiV1ExpenseCategoriesIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV1ExpenseCategoriesIdMutationKey() {
  return ['api', '/api/v1/expense_categories/{id}', 'DELETE'] as const
}

export function getDeleteApiV1ExpenseCategoriesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.expense_categories>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.expense_categories>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.expense_categories>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.expense_categories>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.expense_categories>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ExpenseCategoriesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .expense_categories(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1ExpenseCategoriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.expense_categories>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.expense_categories>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.expense_categories>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.expense_categories>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.expense_categories>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1ExpenseCategoriesIdMutationOptions<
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

export function getApiV1ExpenseCategoriesIdEditQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.expense_categories>[0]>,
) {
  return ['api', '/api/v1/expense_categories/{id}/edit', toValue(params)] as const
}

export function getApiV1ExpenseCategoriesIdEditQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.expense_categories>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.expense_categories>['edit']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ExpenseCategoriesIdEditQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .expense_categories(toValue(params))
        .edit.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ExpenseCategoriesIdEdit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.expense_categories>['edit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.expense_categories>['edit']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.expense_categories>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.expense_categories>['edit']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.expense_categories>['edit']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ExpenseCategoriesIdEditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.expense_categories>['edit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1ExpenseCategoriesIdEditQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .expense_categories(toValue(params))
          .edit.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1ExpenseCategoriesBulkMutationKey() {
  return ['api', '/api/v1/expense_categories/bulk', 'POST'] as const
}

export function getPostApiV1ExpenseCategoriesBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.expense_categories.bulk.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.expense_categories.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.expense_categories.bulk.post>[0]
      options: Parameters<typeof client.api.v1.expense_categories.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ExpenseCategoriesBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.expense_categories.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ExpenseCategoriesBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.expense_categories.bulk.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.expense_categories.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.expense_categories.bulk.post>[0]
            options: Parameters<typeof client.api.v1.expense_categories.bulk.post>[1]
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
  const mutationDefaults = getPostApiV1ExpenseCategoriesBulkMutationOptions<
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

export function getApiV1ExpensesQueryKey(
  options: Parameters<typeof client.api.v1.expenses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/expenses', keyArgs] as const
}

export function getApiV1ExpensesQueryOptions(
  options: Parameters<typeof client.api.v1.expenses.get>[0],
) {
  return {
    queryKey: getApiV1ExpensesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.expenses.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Expenses<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.expenses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.expenses.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.expenses.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.expenses.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1ExpensesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.expenses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ExpensesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.expenses.get({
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

export function getPostApiV1ExpensesMutationKey() {
  return ['api', '/api/v1/expenses', 'POST'] as const
}

export function getPostApiV1ExpensesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.expenses.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.expenses.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.expenses.post>[0]
      options: Parameters<typeof client.api.v1.expenses.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ExpensesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.expenses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Expenses<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.expenses.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.expenses.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.expenses.post>[0]
            options: Parameters<typeof client.api.v1.expenses.post>[1]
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
  const mutationDefaults = getPostApiV1ExpensesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ExpensesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.expenses>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.expenses>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/expenses/{id}', toValue(params), keyArgs] as const
}

export function getApiV1ExpensesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.expenses>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.expenses>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ExpensesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .expenses(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ExpensesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.expenses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.expenses>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.expenses>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.expenses>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.expenses>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ExpensesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.expenses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1ExpensesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .expenses(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1ExpensesIdMutationKey() {
  return ['api', '/api/v1/expenses/{id}', 'PUT'] as const
}

export function getPutApiV1ExpensesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.expenses>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.expenses>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.expenses>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.expenses>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.expenses>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ExpensesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.expenses(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1ExpensesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.expenses>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.expenses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.expenses>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.expenses>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.expenses>['put']>[1]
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
  const mutationDefaults = getPutApiV1ExpensesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1ExpensesIdMutationKey() {
  return ['api', '/api/v1/expenses/{id}', 'DELETE'] as const
}

export function getDeleteApiV1ExpensesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.expenses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.expenses>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.expenses>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.expenses>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.expenses>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ExpensesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.expenses(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1ExpensesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.expenses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.expenses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.expenses>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.expenses>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.expenses>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1ExpensesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ExpensesIdEditQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.expenses>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.expenses>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/expenses/{id}/edit', toValue(params), keyArgs] as const
}

export function getApiV1ExpensesIdEditQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.expenses>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.expenses>['edit']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ExpensesIdEditQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .expenses(toValue(params))
        .edit.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ExpensesIdEdit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.expenses>['edit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.expenses>['edit']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.expenses>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.expenses>['edit']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.expenses>['edit']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ExpensesIdEditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.expenses>['edit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1ExpensesIdEditQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .expenses(toValue(params))
          .edit.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1ExpensesCreateQueryKey(
  options: Parameters<typeof client.api.v1.expenses.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/expenses/create', keyArgs] as const
}

export function getApiV1ExpensesCreateQueryOptions(
  options: Parameters<typeof client.api.v1.expenses.create.get>[0],
) {
  return {
    queryKey: getApiV1ExpensesCreateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.expenses.create.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ExpensesCreate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.expenses.create.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.expenses.create.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.expenses.create.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.expenses.create.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ExpensesCreateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.expenses.create.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ExpensesCreateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.expenses.create.get({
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

export function getPostApiV1ExpensesBulkMutationKey() {
  return ['api', '/api/v1/expenses/bulk', 'POST'] as const
}

export function getPostApiV1ExpensesBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.expenses.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.expenses.bulk.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.expenses.bulk.post>[0]
      options: Parameters<typeof client.api.v1.expenses.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ExpensesBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.expenses.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ExpensesBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.expenses.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.expenses.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.expenses.bulk.post>[0]
            options: Parameters<typeof client.api.v1.expenses.bulk.post>[1]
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
  const mutationDefaults = getPostApiV1ExpensesBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ExpensesIdUploadMutationKey() {
  return ['api', '/api/v1/expenses/{id}/upload', 'POST'] as const
}

export function getPostApiV1ExpensesIdUploadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.expenses>['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.expenses>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.expenses>['upload']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.expenses>['upload']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.expenses>['upload']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ExpensesIdUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .expenses(toValue(params))
        .upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ExpensesIdUpload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.expenses>['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.expenses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.expenses>['upload']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.expenses>['upload']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.expenses>['upload']['post']>[1]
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
  const mutationDefaults = getPostApiV1ExpensesIdUploadMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1ExportMutationKey() {
  return ['api', '/api/v1/export', 'POST'] as const
}

export function getPostApiV1ExportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.export.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.export.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.export.post>[0]
      options: Parameters<typeof client.api.v1.export.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Export<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.export.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.export.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.export.post>[0]
            options: Parameters<typeof client.api.v1.export.post>[1]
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
  const mutationDefaults = getPostApiV1ExportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1GroupSettingsQueryKey(
  options: Parameters<typeof client.api.v1.group_settings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/group_settings', keyArgs] as const
}

export function getApiV1GroupSettingsQueryOptions(
  options: Parameters<typeof client.api.v1.group_settings.get>[0],
) {
  return {
    queryKey: getApiV1GroupSettingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.group_settings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1GroupSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.group_settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.group_settings.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.group_settings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.group_settings.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1GroupSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.group_settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1GroupSettingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.group_settings.get({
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

export function getPostApiV1GroupSettingsMutationKey() {
  return ['api', '/api/v1/group_settings', 'POST'] as const
}

export function getPostApiV1GroupSettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.group_settings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.group_settings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.group_settings.post>[0]
      options: Parameters<typeof client.api.v1.group_settings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GroupSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.group_settings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1GroupSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.group_settings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.group_settings.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.group_settings.post>[0]
            options: Parameters<typeof client.api.v1.group_settings.post>[1]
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
  const mutationDefaults = getPostApiV1GroupSettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1GroupSettingsCreateQueryKey(
  options: Parameters<typeof client.api.v1.group_settings.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/group_settings/create', keyArgs] as const
}

export function getApiV1GroupSettingsCreateQueryOptions(
  options: Parameters<typeof client.api.v1.group_settings.create.get>[0],
) {
  return {
    queryKey: getApiV1GroupSettingsCreateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.group_settings.create.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1GroupSettingsCreate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.group_settings.create.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.group_settings.create.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.group_settings.create.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.group_settings.create.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1GroupSettingsCreateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.group_settings.create.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1GroupSettingsCreateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.group_settings.create.get({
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

export function getApiV1GroupSettingsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.group_settings>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.group_settings>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/group_settings/{id}', toValue(params), keyArgs] as const
}

export function getApiV1GroupSettingsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.group_settings>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.group_settings>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1GroupSettingsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .group_settings(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1GroupSettingsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.group_settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.group_settings>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.group_settings>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.group_settings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.group_settings>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1GroupSettingsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.group_settings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1GroupSettingsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .group_settings(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1GroupSettingsIdMutationKey() {
  return ['api', '/api/v1/group_settings/{id}', 'PUT'] as const
}

export function getPutApiV1GroupSettingsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.group_settings>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.group_settings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.group_settings>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.group_settings>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.group_settings>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1GroupSettingsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.group_settings(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1GroupSettingsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.group_settings>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.group_settings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.group_settings>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.group_settings>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.group_settings>['put']>[1]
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
  const mutationDefaults = getPutApiV1GroupSettingsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV1GroupSettingsIdMutationKey() {
  return ['api', '/api/v1/group_settings/{id}', 'DELETE'] as const
}

export function getDeleteApiV1GroupSettingsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.group_settings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.group_settings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.group_settings>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.group_settings>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.group_settings>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1GroupSettingsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .group_settings(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1GroupSettingsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.group_settings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.group_settings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.group_settings>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.group_settings>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.group_settings>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1GroupSettingsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1GroupSettingsIdEditQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.group_settings>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.group_settings>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/group_settings/{id}/edit', toValue(params), keyArgs] as const
}

export function getApiV1GroupSettingsIdEditQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.group_settings>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.group_settings>['edit']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1GroupSettingsIdEditQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .group_settings(toValue(params))
        .edit.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1GroupSettingsIdEdit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.group_settings>['edit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.group_settings>['edit']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.group_settings>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.group_settings>['edit']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.group_settings>['edit']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1GroupSettingsIdEditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.group_settings>['edit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1GroupSettingsIdEditQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .group_settings(toValue(params))
          .edit.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1GroupSettingsBulkMutationKey() {
  return ['api', '/api/v1/group_settings/bulk', 'POST'] as const
}

export function getPostApiV1GroupSettingsBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.group_settings.bulk.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.group_settings.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.group_settings.bulk.post>[0]
      options: Parameters<typeof client.api.v1.group_settings.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GroupSettingsBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.group_settings.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1GroupSettingsBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.group_settings.bulk.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.group_settings.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.group_settings.bulk.post>[0]
            options: Parameters<typeof client.api.v1.group_settings.bulk.post>[1]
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
  const mutationDefaults = getPostApiV1GroupSettingsBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1GroupSettingsIdUploadMutationKey() {
  return ['api', '/api/v1/group_settings/{id}/upload', 'POST'] as const
}

export function getPostApiV1GroupSettingsIdUploadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.group_settings>['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.group_settings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.group_settings>['upload']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.group_settings>['upload']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.group_settings>['upload']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GroupSettingsIdUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .group_settings(toValue(params))
        .upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1GroupSettingsIdUpload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.group_settings>['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.group_settings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.group_settings>['upload']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.group_settings>['upload']['post']>[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.group_settings>['upload']['post']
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
  const mutationDefaults = getPostApiV1GroupSettingsIdUploadMutationOptions<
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

export function getPostApiV1PreimportMutationKey() {
  return ['api', '/api/v1/preimport', 'POST'] as const
}

export function getPostApiV1PreimportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.preimport.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.preimport.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.preimport.post>[0]
      options: Parameters<typeof client.api.v1.preimport.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PreimportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.preimport.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Preimport<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.preimport.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.preimport.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.preimport.post>[0]
            options: Parameters<typeof client.api.v1.preimport.post>[1]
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
  const mutationDefaults = getPostApiV1PreimportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ImportMutationKey() {
  return ['api', '/api/v1/import', 'POST'] as const
}

export function getPostApiV1ImportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.import.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.import.post>[0]
      options: Parameters<typeof client.api.v1.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Import<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.import.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.import.post>[0]
            options: Parameters<typeof client.api.v1.import.post>[1]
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
  const mutationDefaults = getPostApiV1ImportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ImportJsonMutationKey() {
  return ['api', '/api/v1/import_json', 'POST'] as const
}

export function getPostApiV1ImportJsonMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.import_json.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.import_json.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.import_json.post>[0]
      options: Parameters<typeof client.api.v1.import_json.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ImportJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.import_json.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ImportJson<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.import_json.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.import_json.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.import_json.post>[0]
            options: Parameters<typeof client.api.v1.import_json.post>[1]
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
  const mutationDefaults = getPostApiV1ImportJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ConfirmPurchaseMutationKey() {
  return ['api', '/api/v1/confirm_purchase', 'POST'] as const
}

export function getPostApiV1ConfirmPurchaseMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.confirm_purchase.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.confirm_purchase.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.confirm_purchase.post>[0]
      options: Parameters<typeof client.api.v1.confirm_purchase.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ConfirmPurchaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.confirm_purchase.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ConfirmPurchase<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.confirm_purchase.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.confirm_purchase.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.confirm_purchase.post>[0]
            options: Parameters<typeof client.api.v1.confirm_purchase.post>[1]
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
  const mutationDefaults = getPostApiV1ConfirmPurchaseMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ProcessWebhookMutationKey() {
  return ['api', '/api/v1/process_webhook', 'POST'] as const
}

export function getPostApiV1ProcessWebhookMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.process_webhook.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.process_webhook.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.process_webhook.post>[0]
      options: Parameters<typeof client.api.v1.process_webhook.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ProcessWebhookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.process_webhook.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ProcessWebhook<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.process_webhook.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.process_webhook.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.process_webhook.post>[0]
            options: Parameters<typeof client.api.v1.process_webhook.post>[1]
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
  const mutationDefaults = getPostApiV1ProcessWebhookMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ClaimLicenseMutationKey() {
  return ['api', '/api/v1/claim_license', 'POST'] as const
}

export function getPostApiV1ClaimLicenseMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.claim_license.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.claim_license.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.claim_license.post>[0]
      options: Parameters<typeof client.api.v1.claim_license.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ClaimLicenseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.claim_license.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ClaimLicense<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.claim_license.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.claim_license.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.claim_license.post>[0]
            options: Parameters<typeof client.api.v1.claim_license.post>[1]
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
  const mutationDefaults = getPostApiV1ClaimLicenseMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1LogoutMutationKey() {
  return ['api', '/api/v1/logout', 'POST'] as const
}

export function getPostApiV1LogoutMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.logout.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.logout.post>[0]
      options: Parameters<typeof client.api.v1.logout.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LogoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.logout.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Logout<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.logout.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.logout.post>[0]
            options: Parameters<typeof client.api.v1.logout.post>[1]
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
  const mutationDefaults = getPostApiV1LogoutMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1CompaniesPurgeCompanyMutationKey() {
  return ['api', '/api/v1/companies/purge/{company}', 'POST'] as const
}

export function getPostApiV1CompaniesPurgeCompanyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.companies.purge>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.companies.purge>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.companies.purge>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.companies.purge>['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.companies.purge>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CompaniesPurgeCompanyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.companies
        .purge(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1CompaniesPurgeCompany<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.companies.purge>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.companies.purge>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.companies.purge>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.companies.purge>['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.companies.purge>['post']>[1]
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
  const mutationDefaults = getPostApiV1CompaniesPurgeCompanyMutationOptions<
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

export function getPostApiV1CompaniesPurgeSaveSettingsCompanyMutationKey() {
  return ['api', '/api/v1/companies/purge_save_settings/{company}', 'POST'] as const
}

export function getPostApiV1CompaniesPurgeSaveSettingsCompanyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.companies.purge_save_settings>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.companies.purge_save_settings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.companies.purge_save_settings>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.companies.purge_save_settings>['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.companies.purge_save_settings>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CompaniesPurgeSaveSettingsCompanyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.companies
        .purge_save_settings(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1CompaniesPurgeSaveSettingsCompany<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.companies.purge_save_settings>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.companies.purge_save_settings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.companies.purge_save_settings>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.v1.companies.purge_save_settings>['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.companies.purge_save_settings>['post']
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
  const mutationDefaults = getPostApiV1CompaniesPurgeSaveSettingsCompanyMutationOptions<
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

export function getPostApiV1OneTimeTokenMutationKey() {
  return ['api', '/api/v1/one_time_token', 'POST'] as const
}

export function getPostApiV1OneTimeTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.one_time_token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.one_time_token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.one_time_token.post>[0]
      options: Parameters<typeof client.api.v1.one_time_token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1OneTimeTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.one_time_token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1OneTimeToken<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.one_time_token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.one_time_token.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.one_time_token.post>[0]
            options: Parameters<typeof client.api.v1.one_time_token.post>[1]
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
  const mutationDefaults = getPostApiV1OneTimeTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1PaymentTermsQueryKey(
  options: Parameters<typeof client.api.v1.payment_terms.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/payment_terms', keyArgs] as const
}

export function getApiV1PaymentTermsQueryOptions(
  options: Parameters<typeof client.api.v1.payment_terms.get>[0],
) {
  return {
    queryKey: getApiV1PaymentTermsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.payment_terms.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1PaymentTerms<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.payment_terms.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.payment_terms.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.payment_terms.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.payment_terms.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1PaymentTermsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.payment_terms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1PaymentTermsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.payment_terms.get({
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

export function getPostApiV1PaymentTermsMutationKey() {
  return ['api', '/api/v1/payment_terms', 'POST'] as const
}

export function getPostApiV1PaymentTermsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.payment_terms.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.payment_terms.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.payment_terms.post>[0]
      options: Parameters<typeof client.api.v1.payment_terms.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PaymentTermsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.payment_terms.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1PaymentTerms<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.payment_terms.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.payment_terms.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.payment_terms.post>[0]
            options: Parameters<typeof client.api.v1.payment_terms.post>[1]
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
  const mutationDefaults = getPostApiV1PaymentTermsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1PaymentTermsCreateQueryKey(
  options: Parameters<typeof client.api.v1.payment_terms.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/payment_terms/create', keyArgs] as const
}

export function getApiV1PaymentTermsCreateQueryOptions(
  options: Parameters<typeof client.api.v1.payment_terms.create.get>[0],
) {
  return {
    queryKey: getApiV1PaymentTermsCreateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.payment_terms.create.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1PaymentTermsCreate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.payment_terms.create.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.payment_terms.create.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.payment_terms.create.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.payment_terms.create.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1PaymentTermsCreateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.payment_terms.create.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1PaymentTermsCreateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.payment_terms.create.get({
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

export function getApiV1PaymentTermsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.payment_terms>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.payment_terms>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/payment_terms/{id}', toValue(params), keyArgs] as const
}

export function getApiV1PaymentTermsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.payment_terms>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.payment_terms>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1PaymentTermsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .payment_terms(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1PaymentTermsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.payment_terms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.payment_terms>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.payment_terms>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.payment_terms>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.payment_terms>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1PaymentTermsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.payment_terms>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1PaymentTermsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .payment_terms(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1PaymentTermsIdMutationKey() {
  return ['api', '/api/v1/payment_terms/{id}', 'PUT'] as const
}

export function getPutApiV1PaymentTermsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.payment_terms>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.payment_terms>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.payment_terms>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.payment_terms>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.payment_terms>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1PaymentTermsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.payment_terms(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1PaymentTermsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.payment_terms>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.payment_terms>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.payment_terms>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.payment_terms>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.payment_terms>['put']>[1]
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
  const mutationDefaults = getPutApiV1PaymentTermsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1PaymentTermsIdMutationKey() {
  return ['api', '/api/v1/payment_terms/{id}', 'DELETE'] as const
}

export function getDeleteApiV1PaymentTermsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.payment_terms>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.payment_terms>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.payment_terms>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.payment_terms>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.payment_terms>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1PaymentTermsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .payment_terms(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1PaymentTermsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.payment_terms>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.payment_terms>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.payment_terms>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.payment_terms>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.payment_terms>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1PaymentTermsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1PaymentTermsIdEditQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.payment_terms>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.payment_terms>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/payment_terms/{id}/edit', toValue(params), keyArgs] as const
}

export function getApiV1PaymentTermsIdEditQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.payment_terms>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.payment_terms>['edit']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1PaymentTermsIdEditQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .payment_terms(toValue(params))
        .edit.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1PaymentTermsIdEdit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.payment_terms>['edit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.payment_terms>['edit']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.payment_terms>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.payment_terms>['edit']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.payment_terms>['edit']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1PaymentTermsIdEditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.payment_terms>['edit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1PaymentTermsIdEditQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .payment_terms(toValue(params))
          .edit.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1PaymentTermsBulkMutationKey() {
  return ['api', '/api/v1/payment_terms/bulk', 'POST'] as const
}

export function getPostApiV1PaymentTermsBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.payment_terms.bulk.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.payment_terms.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.payment_terms.bulk.post>[0]
      options: Parameters<typeof client.api.v1.payment_terms.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PaymentTermsBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.payment_terms.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1PaymentTermsBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.payment_terms.bulk.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.payment_terms.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.payment_terms.bulk.post>[0]
            options: Parameters<typeof client.api.v1.payment_terms.bulk.post>[1]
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
  const mutationDefaults = getPostApiV1PaymentTermsBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1PingQueryKey() {
  return ['api', '/api/v1/ping'] as const
}

export function getApiV1PingQueryOptions(options: Parameters<typeof client.api.v1.ping.get>[0]) {
  return {
    queryKey: getApiV1PingQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.ping.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Ping<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.ping.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.ping.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.ping.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1PingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.ping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1PingQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.ping.get({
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

export function getApiV1HealthCheckQueryKey() {
  return ['api', '/api/v1/health_check'] as const
}

export function getApiV1HealthCheckQueryOptions(
  options: Parameters<typeof client.api.v1.health_check.get>[0],
) {
  return {
    queryKey: getApiV1HealthCheckQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.health_check.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1HealthCheck<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.health_check.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.health_check.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.health_check.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.health_check.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1HealthCheckQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.health_check.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1HealthCheckQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.health_check.get({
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

export function getApiV1LastErrorQueryKey() {
  return ['api', '/api/v1/last_error'] as const
}

export function getApiV1LastErrorQueryOptions(
  options: Parameters<typeof client.api.v1.last_error.get>[0],
) {
  return {
    queryKey: getApiV1LastErrorQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.last_error.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1LastError<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.last_error.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.last_error.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.last_error.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.last_error.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1LastErrorQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.last_error.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1LastErrorQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.last_error.get({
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

export function getPostApiV1PostmarkWebhookMutationKey() {
  return ['api', '/api/v1/postmark_webhook', 'POST'] as const
}

export function getPostApiV1PostmarkWebhookMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.postmark_webhook.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.postmark_webhook.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.postmark_webhook.post>[0]
      options: Parameters<typeof client.api.v1.postmark_webhook.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PostmarkWebhookMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.postmark_webhook.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1PostmarkWebhook<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.postmark_webhook.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.postmark_webhook.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.postmark_webhook.post>[0]
            options: Parameters<typeof client.api.v1.postmark_webhook.post>[1]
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
  const mutationDefaults = getPostApiV1PostmarkWebhookMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1PreviewMutationKey() {
  return ['api', '/api/v1/preview', 'POST'] as const
}

export function getPostApiV1PreviewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.preview.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.preview.post>[0]
      options: Parameters<typeof client.api.v1.preview.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.preview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Preview<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.preview.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.preview.post>[0]
            options: Parameters<typeof client.api.v1.preview.post>[1]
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
  const mutationDefaults = getPostApiV1PreviewMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1PreviewPurchaseOrderMutationKey() {
  return ['api', '/api/v1/preview/purchase_order', 'POST'] as const
}

export function getPostApiV1PreviewPurchaseOrderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.preview.purchase_order.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.preview.purchase_order.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.preview.purchase_order.post>[0]
      options: Parameters<typeof client.api.v1.preview.purchase_order.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PreviewPurchaseOrderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.preview.purchase_order.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1PreviewPurchaseOrder<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.preview.purchase_order.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.preview.purchase_order.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.preview.purchase_order.post>[0]
            options: Parameters<typeof client.api.v1.preview.purchase_order.post>[1]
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
  const mutationDefaults = getPostApiV1PreviewPurchaseOrderMutationOptions<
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

export function getApiV1RecurringExpensesQueryKey(
  options: Parameters<typeof client.api.v1.recurring_expenses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/recurring_expenses', keyArgs] as const
}

export function getApiV1RecurringExpensesQueryOptions(
  options: Parameters<typeof client.api.v1.recurring_expenses.get>[0],
) {
  return {
    queryKey: getApiV1RecurringExpensesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.recurring_expenses.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1RecurringExpenses<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.recurring_expenses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.recurring_expenses.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.recurring_expenses.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.recurring_expenses.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1RecurringExpensesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.recurring_expenses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1RecurringExpensesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.recurring_expenses.get({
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

export function getPostApiV1RecurringExpensesMutationKey() {
  return ['api', '/api/v1/recurring_expenses', 'POST'] as const
}

export function getPostApiV1RecurringExpensesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.recurring_expenses.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.recurring_expenses.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.recurring_expenses.post>[0]
      options: Parameters<typeof client.api.v1.recurring_expenses.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RecurringExpensesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.recurring_expenses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RecurringExpenses<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.recurring_expenses.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.recurring_expenses.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.recurring_expenses.post>[0]
            options: Parameters<typeof client.api.v1.recurring_expenses.post>[1]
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
  const mutationDefaults = getPostApiV1RecurringExpensesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1RecurringExpensesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.recurring_expenses>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.recurring_expenses>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/recurring_expenses/{id}', toValue(params), keyArgs] as const
}

export function getApiV1RecurringExpensesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.recurring_expenses>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.recurring_expenses>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1RecurringExpensesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .recurring_expenses(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1RecurringExpensesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_expenses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_expenses>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.recurring_expenses>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_expenses>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_expenses>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1RecurringExpensesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.recurring_expenses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1RecurringExpensesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .recurring_expenses(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1RecurringExpensesIdMutationKey() {
  return ['api', '/api/v1/recurring_expenses/{id}', 'PUT'] as const
}

export function getPutApiV1RecurringExpensesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_expenses>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.recurring_expenses>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_expenses>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.recurring_expenses>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.recurring_expenses>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1RecurringExpensesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .recurring_expenses(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1RecurringExpensesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_expenses>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.recurring_expenses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_expenses>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.recurring_expenses>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.recurring_expenses>['put']>[1]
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
  const mutationDefaults = getPutApiV1RecurringExpensesIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV1RecurringExpensesIdMutationKey() {
  return ['api', '/api/v1/recurring_expenses/{id}', 'DELETE'] as const
}

export function getDeleteApiV1RecurringExpensesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_expenses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.recurring_expenses>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_expenses>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.recurring_expenses>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.recurring_expenses>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1RecurringExpensesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .recurring_expenses(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1RecurringExpensesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_expenses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.recurring_expenses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_expenses>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.recurring_expenses>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.recurring_expenses>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1RecurringExpensesIdMutationOptions<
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

export function getApiV1RecurringExpensesIdEditQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.recurring_expenses>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.recurring_expenses>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/recurring_expenses/{id}/edit', toValue(params), keyArgs] as const
}

export function getApiV1RecurringExpensesIdEditQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.recurring_expenses>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.recurring_expenses>['edit']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1RecurringExpensesIdEditQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .recurring_expenses(toValue(params))
        .edit.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1RecurringExpensesIdEdit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_expenses>['edit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.recurring_expenses>['edit']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.recurring_expenses>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_expenses>['edit']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_expenses>['edit']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1RecurringExpensesIdEditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.recurring_expenses>['edit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1RecurringExpensesIdEditQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .recurring_expenses(toValue(params))
          .edit.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1RecurringExpensesCreateQueryKey(
  options: Parameters<typeof client.api.v1.recurring_expenses.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/recurring_expenses/create', keyArgs] as const
}

export function getApiV1RecurringExpensesCreateQueryOptions(
  options: Parameters<typeof client.api.v1.recurring_expenses.create.get>[0],
) {
  return {
    queryKey: getApiV1RecurringExpensesCreateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.recurring_expenses.create.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1RecurringExpensesCreate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.recurring_expenses.create.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.recurring_expenses.create.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.recurring_expenses.create.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.recurring_expenses.create.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1RecurringExpensesCreateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.recurring_expenses.create.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1RecurringExpensesCreateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.recurring_expenses.create.get({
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

export function getPostApiV1RecurringExpensesBulkMutationKey() {
  return ['api', '/api/v1/recurring_expenses/bulk', 'POST'] as const
}

export function getPostApiV1RecurringExpensesBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.recurring_expenses.bulk.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.recurring_expenses.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.recurring_expenses.bulk.post>[0]
      options: Parameters<typeof client.api.v1.recurring_expenses.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RecurringExpensesBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.recurring_expenses.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RecurringExpensesBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.recurring_expenses.bulk.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.recurring_expenses.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.recurring_expenses.bulk.post>[0]
            options: Parameters<typeof client.api.v1.recurring_expenses.bulk.post>[1]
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
  const mutationDefaults = getPostApiV1RecurringExpensesBulkMutationOptions<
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

export function getPostApiV1RecurringExpensesIdUploadMutationKey() {
  return ['api', '/api/v1/recurring_expenses/{id}/upload', 'POST'] as const
}

export function getPostApiV1RecurringExpensesIdUploadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.recurring_expenses>['upload']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.recurring_expenses>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_expenses>['upload']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.recurring_expenses>['upload']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.recurring_expenses>['upload']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RecurringExpensesIdUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .recurring_expenses(toValue(params))
        .upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RecurringExpensesIdUpload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.recurring_expenses>['upload']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.recurring_expenses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.recurring_expenses>['upload']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.recurring_expenses>['upload']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.recurring_expenses>['upload']['post']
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
  const mutationDefaults = getPostApiV1RecurringExpensesIdUploadMutationOptions<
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

export function getApiV1RecurringQuotesQueryKey(
  options: Parameters<typeof client.api.v1.recurring_quotes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/recurring_quotes', keyArgs] as const
}

export function getApiV1RecurringQuotesQueryOptions(
  options: Parameters<typeof client.api.v1.recurring_quotes.get>[0],
) {
  return {
    queryKey: getApiV1RecurringQuotesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.recurring_quotes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1RecurringQuotes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.recurring_quotes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.recurring_quotes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.recurring_quotes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.recurring_quotes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1RecurringQuotesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.recurring_quotes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1RecurringQuotesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.recurring_quotes.get({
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

export function getPostApiV1RecurringQuotesMutationKey() {
  return ['api', '/api/v1/recurring_quotes', 'POST'] as const
}

export function getPostApiV1RecurringQuotesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.recurring_quotes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.recurring_quotes.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.recurring_quotes.post>[0]
      options: Parameters<typeof client.api.v1.recurring_quotes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RecurringQuotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.recurring_quotes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RecurringQuotes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.recurring_quotes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.recurring_quotes.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.recurring_quotes.post>[0]
            options: Parameters<typeof client.api.v1.recurring_quotes.post>[1]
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
  const mutationDefaults = getPostApiV1RecurringQuotesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1RecurringQuotesCreateQueryKey(
  options: Parameters<typeof client.api.v1.recurring_quotes.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/recurring_quotes/create', keyArgs] as const
}

export function getApiV1RecurringQuotesCreateQueryOptions(
  options: Parameters<typeof client.api.v1.recurring_quotes.create.get>[0],
) {
  return {
    queryKey: getApiV1RecurringQuotesCreateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.recurring_quotes.create.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1RecurringQuotesCreate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.recurring_quotes.create.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.recurring_quotes.create.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.recurring_quotes.create.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.recurring_quotes.create.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1RecurringQuotesCreateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.recurring_quotes.create.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1RecurringQuotesCreateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.recurring_quotes.create.get({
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

export function getApiV1RecurringQuotesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.recurring_quotes>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.recurring_quotes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/recurring_quotes/{id}', toValue(params), keyArgs] as const
}

export function getApiV1RecurringQuotesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.recurring_quotes>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.recurring_quotes>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1RecurringQuotesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .recurring_quotes(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1RecurringQuotesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_quotes>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.recurring_quotes>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_quotes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_quotes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1RecurringQuotesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.recurring_quotes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1RecurringQuotesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .recurring_quotes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1RecurringQuotesIdMutationKey() {
  return ['api', '/api/v1/recurring_quotes/{id}', 'PUT'] as const
}

export function getPutApiV1RecurringQuotesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_quotes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.recurring_quotes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_quotes>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.recurring_quotes>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.recurring_quotes>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1RecurringQuotesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .recurring_quotes(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1RecurringQuotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_quotes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.recurring_quotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_quotes>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.recurring_quotes>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.recurring_quotes>['put']>[1]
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
  const mutationDefaults = getPutApiV1RecurringQuotesIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV1RecurringQuotesIdMutationKey() {
  return ['api', '/api/v1/recurring_quotes/{id}', 'DELETE'] as const
}

export function getDeleteApiV1RecurringQuotesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_quotes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.recurring_quotes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_quotes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.recurring_quotes>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.recurring_quotes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1RecurringQuotesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .recurring_quotes(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1RecurringQuotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_quotes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.recurring_quotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_quotes>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.recurring_quotes>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.recurring_quotes>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1RecurringQuotesIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1RecurringQuotesIdEditQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.recurring_quotes>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.recurring_quotes>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/recurring_quotes/{id}/edit', toValue(params), keyArgs] as const
}

export function getApiV1RecurringQuotesIdEditQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.recurring_quotes>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.recurring_quotes>['edit']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1RecurringQuotesIdEditQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .recurring_quotes(toValue(params))
        .edit.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1RecurringQuotesIdEdit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_quotes>['edit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_quotes>['edit']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.recurring_quotes>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_quotes>['edit']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_quotes>['edit']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1RecurringQuotesIdEditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.recurring_quotes>['edit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1RecurringQuotesIdEditQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .recurring_quotes(toValue(params))
          .edit.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1RecurringQuotesIdUploadMutationKey() {
  return ['api', '/api/v1/recurring_quotes/{id}/upload', 'POST'] as const
}

export function getPostApiV1RecurringQuotesIdUploadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.recurring_quotes>['upload']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.recurring_quotes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_quotes>['upload']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.recurring_quotes>['upload']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.recurring_quotes>['upload']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RecurringQuotesIdUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .recurring_quotes(toValue(params))
        .upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RecurringQuotesIdUpload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.recurring_quotes>['upload']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.recurring_quotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.recurring_quotes>['upload']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.recurring_quotes>['upload']['post']>[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.recurring_quotes>['upload']['post']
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
  const mutationDefaults = getPostApiV1RecurringQuotesIdUploadMutationOptions<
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

export function getPostApiV1RecurringQuotesBulkMutationKey() {
  return ['api', '/api/v1/recurring_quotes/bulk', 'POST'] as const
}

export function getPostApiV1RecurringQuotesBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.recurring_quotes.bulk.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.recurring_quotes.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.recurring_quotes.bulk.post>[0]
      options: Parameters<typeof client.api.v1.recurring_quotes.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RecurringQuotesBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.recurring_quotes.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RecurringQuotesBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.recurring_quotes.bulk.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.recurring_quotes.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.recurring_quotes.bulk.post>[0]
            options: Parameters<typeof client.api.v1.recurring_quotes.bulk.post>[1]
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
  const mutationDefaults = getPostApiV1RecurringQuotesBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ReportsContactsMutationKey() {
  return ['api', '/api/v1/reports/contacts', 'POST'] as const
}

export function getPostApiV1ReportsContactsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.contacts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.contacts.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.reports.contacts.post>[0]
      options: Parameters<typeof client.api.v1.reports.contacts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReportsContactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.reports.contacts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ReportsContacts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.contacts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.reports.contacts.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.reports.contacts.post>[0]
            options: Parameters<typeof client.api.v1.reports.contacts.post>[1]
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
  const mutationDefaults = getPostApiV1ReportsContactsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ReportsClientsMutationKey() {
  return ['api', '/api/v1/reports/clients', 'POST'] as const
}

export function getPostApiV1ReportsClientsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.clients.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.clients.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.reports.clients.post>[0]
      options: Parameters<typeof client.api.v1.reports.clients.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReportsClientsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.reports.clients.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ReportsClients<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.clients.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.reports.clients.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.reports.clients.post>[0]
            options: Parameters<typeof client.api.v1.reports.clients.post>[1]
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
  const mutationDefaults = getPostApiV1ReportsClientsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ReportsCreditsMutationKey() {
  return ['api', '/api/v1/reports/credits', 'POST'] as const
}

export function getPostApiV1ReportsCreditsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.credits.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.credits.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.reports.credits.post>[0]
      options: Parameters<typeof client.api.v1.reports.credits.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReportsCreditsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.reports.credits.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ReportsCredits<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.credits.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.reports.credits.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.reports.credits.post>[0]
            options: Parameters<typeof client.api.v1.reports.credits.post>[1]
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
  const mutationDefaults = getPostApiV1ReportsCreditsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ReportsDocumentsMutationKey() {
  return ['api', '/api/v1/reports/documents', 'POST'] as const
}

export function getPostApiV1ReportsDocumentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.documents.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.reports.documents.post>[0]
      options: Parameters<typeof client.api.v1.reports.documents.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReportsDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.reports.documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ReportsDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.reports.documents.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.reports.documents.post>[0]
            options: Parameters<typeof client.api.v1.reports.documents.post>[1]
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
  const mutationDefaults = getPostApiV1ReportsDocumentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ReportsExpensesMutationKey() {
  return ['api', '/api/v1/reports/expenses', 'POST'] as const
}

export function getPostApiV1ReportsExpensesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.expenses.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.expenses.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.reports.expenses.post>[0]
      options: Parameters<typeof client.api.v1.reports.expenses.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReportsExpensesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.reports.expenses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ReportsExpenses<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.expenses.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.reports.expenses.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.reports.expenses.post>[0]
            options: Parameters<typeof client.api.v1.reports.expenses.post>[1]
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
  const mutationDefaults = getPostApiV1ReportsExpensesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ReportsInvoiceItemsMutationKey() {
  return ['api', '/api/v1/reports/invoice_items', 'POST'] as const
}

export function getPostApiV1ReportsInvoiceItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.invoice_items.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.invoice_items.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.reports.invoice_items.post>[0]
      options: Parameters<typeof client.api.v1.reports.invoice_items.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReportsInvoiceItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.reports.invoice_items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ReportsInvoiceItems<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.invoice_items.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.reports.invoice_items.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.reports.invoice_items.post>[0]
            options: Parameters<typeof client.api.v1.reports.invoice_items.post>[1]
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
  const mutationDefaults = getPostApiV1ReportsInvoiceItemsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ReportsInvoicesMutationKey() {
  return ['api', '/api/v1/reports/invoices', 'POST'] as const
}

export function getPostApiV1ReportsInvoicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.invoices.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.invoices.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.reports.invoices.post>[0]
      options: Parameters<typeof client.api.v1.reports.invoices.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReportsInvoicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.reports.invoices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ReportsInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.invoices.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.reports.invoices.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.reports.invoices.post>[0]
            options: Parameters<typeof client.api.v1.reports.invoices.post>[1]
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
  const mutationDefaults = getPostApiV1ReportsInvoicesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ReportsPaymentsMutationKey() {
  return ['api', '/api/v1/reports/payments', 'POST'] as const
}

export function getPostApiV1ReportsPaymentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.payments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.payments.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.reports.payments.post>[0]
      options: Parameters<typeof client.api.v1.reports.payments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReportsPaymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.reports.payments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ReportsPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.payments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.reports.payments.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.reports.payments.post>[0]
            options: Parameters<typeof client.api.v1.reports.payments.post>[1]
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
  const mutationDefaults = getPostApiV1ReportsPaymentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ReportsProductsMutationKey() {
  return ['api', '/api/v1/reports/products', 'POST'] as const
}

export function getPostApiV1ReportsProductsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.products.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.products.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.reports.products.post>[0]
      options: Parameters<typeof client.api.v1.reports.products.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReportsProductsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.reports.products.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ReportsProducts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.products.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.reports.products.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.reports.products.post>[0]
            options: Parameters<typeof client.api.v1.reports.products.post>[1]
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
  const mutationDefaults = getPostApiV1ReportsProductsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ReportsProductSalesMutationKey() {
  return ['api', '/api/v1/reports/product_sales', 'POST'] as const
}

export function getPostApiV1ReportsProductSalesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.product_sales.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.product_sales.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.reports.product_sales.post>[0]
      options: Parameters<typeof client.api.v1.reports.product_sales.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReportsProductSalesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.reports.product_sales.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ReportsProductSales<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.product_sales.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.reports.product_sales.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.reports.product_sales.post>[0]
            options: Parameters<typeof client.api.v1.reports.product_sales.post>[1]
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
  const mutationDefaults = getPostApiV1ReportsProductSalesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ReportsProfitlossMutationKey() {
  return ['api', '/api/v1/reports/profitloss', 'POST'] as const
}

export function getPostApiV1ReportsProfitlossMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.profitloss.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.profitloss.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.reports.profitloss.post>[0]
      options: Parameters<typeof client.api.v1.reports.profitloss.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReportsProfitlossMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.reports.profitloss.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ReportsProfitloss<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.profitloss.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.reports.profitloss.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.reports.profitloss.post>[0]
            options: Parameters<typeof client.api.v1.reports.profitloss.post>[1]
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
  const mutationDefaults = getPostApiV1ReportsProfitlossMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ReportsQuoteItemsMutationKey() {
  return ['api', '/api/v1/reports/quote_items', 'POST'] as const
}

export function getPostApiV1ReportsQuoteItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.quote_items.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.quote_items.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.reports.quote_items.post>[0]
      options: Parameters<typeof client.api.v1.reports.quote_items.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReportsQuoteItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.reports.quote_items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ReportsQuoteItems<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.quote_items.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.reports.quote_items.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.reports.quote_items.post>[0]
            options: Parameters<typeof client.api.v1.reports.quote_items.post>[1]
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
  const mutationDefaults = getPostApiV1ReportsQuoteItemsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ReportsQuotesMutationKey() {
  return ['api', '/api/v1/reports/quotes', 'POST'] as const
}

export function getPostApiV1ReportsQuotesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.quotes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.reports.quotes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.reports.quotes.post>[0]
      options: Parameters<typeof client.api.v1.reports.quotes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReportsQuotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.reports.quotes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ReportsQuotes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.quotes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.reports.quotes.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.reports.quotes.post>[0]
            options: Parameters<typeof client.api.v1.reports.quotes.post>[1]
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
  const mutationDefaults = getPostApiV1ReportsQuotesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ReportsRecurringInvoicesMutationKey() {
  return ['api', '/api/v1/reports/recurring_invoices', 'POST'] as const
}

export function getPostApiV1ReportsRecurringInvoicesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.recurring_invoices.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.recurring_invoices.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.reports.recurring_invoices.post>[0]
      options: Parameters<typeof client.api.v1.reports.recurring_invoices.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReportsRecurringInvoicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.reports.recurring_invoices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ReportsRecurringInvoices<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.recurring_invoices.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.reports.recurring_invoices.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.reports.recurring_invoices.post>[0]
            options: Parameters<typeof client.api.v1.reports.recurring_invoices.post>[1]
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
  const mutationDefaults = getPostApiV1ReportsRecurringInvoicesMutationOptions<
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

export function getPostApiV1ReportsTasksMutationKey() {
  return ['api', '/api/v1/reports/tasks', 'POST'] as const
}

export function getPostApiV1ReportsTasksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.tasks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.reports.tasks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.reports.tasks.post>[0]
      options: Parameters<typeof client.api.v1.reports.tasks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReportsTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.reports.tasks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ReportsTasks<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.tasks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.reports.tasks.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.reports.tasks.post>[0]
            options: Parameters<typeof client.api.v1.reports.tasks.post>[1]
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
  const mutationDefaults = getPostApiV1ReportsTasksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ReportsActivitiesMutationKey() {
  return ['api', '/api/v1/reports/activities', 'POST'] as const
}

export function getPostApiV1ReportsActivitiesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.activities.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.activities.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.reports.activities.post>[0]
      options: Parameters<typeof client.api.v1.reports.activities.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReportsActivitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.reports.activities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ReportsActivities<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.activities.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.reports.activities.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.reports.activities.post>[0]
            options: Parameters<typeof client.api.v1.reports.activities.post>[1]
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
  const mutationDefaults = getPostApiV1ReportsActivitiesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ReportsClientContactsMutationKey() {
  return ['api', '/api/v1/reports/client_contacts', 'POST'] as const
}

export function getPostApiV1ReportsClientContactsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.client_contacts.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.client_contacts.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.reports.client_contacts.post>[0]
      options: Parameters<typeof client.api.v1.reports.client_contacts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReportsClientContactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.reports.client_contacts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ReportsClientContacts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.client_contacts.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.reports.client_contacts.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.reports.client_contacts.post>[0]
            options: Parameters<typeof client.api.v1.reports.client_contacts.post>[1]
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
  const mutationDefaults = getPostApiV1ReportsClientContactsMutationOptions<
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

export function getPostApiV1ReportsArDetailReportMutationKey() {
  return ['api', '/api/v1/reports/ar_detail_report', 'POST'] as const
}

export function getPostApiV1ReportsArDetailReportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.ar_detail_report.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.ar_detail_report.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.reports.ar_detail_report.post>[0]
      options: Parameters<typeof client.api.v1.reports.ar_detail_report.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReportsArDetailReportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.reports.ar_detail_report.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ReportsArDetailReport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.ar_detail_report.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.reports.ar_detail_report.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.reports.ar_detail_report.post>[0]
            options: Parameters<typeof client.api.v1.reports.ar_detail_report.post>[1]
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
  const mutationDefaults = getPostApiV1ReportsArDetailReportMutationOptions<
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

export function getPostApiV1ReportsArSummaryReportMutationKey() {
  return ['api', '/api/v1/reports/ar_summary_report', 'POST'] as const
}

export function getPostApiV1ReportsArSummaryReportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.ar_summary_report.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.ar_summary_report.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.reports.ar_summary_report.post>[0]
      options: Parameters<typeof client.api.v1.reports.ar_summary_report.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReportsArSummaryReportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.reports.ar_summary_report.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ReportsArSummaryReport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.ar_summary_report.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.reports.ar_summary_report.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.reports.ar_summary_report.post>[0]
            options: Parameters<typeof client.api.v1.reports.ar_summary_report.post>[1]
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
  const mutationDefaults = getPostApiV1ReportsArSummaryReportMutationOptions<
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

export function getPostApiV1ReportsClientBalanceReportMutationKey() {
  return ['api', '/api/v1/reports/client_balance_report', 'POST'] as const
}

export function getPostApiV1ReportsClientBalanceReportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.client_balance_report.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.client_balance_report.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.reports.client_balance_report.post>[0]
      options: Parameters<typeof client.api.v1.reports.client_balance_report.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReportsClientBalanceReportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.reports.client_balance_report.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ReportsClientBalanceReport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.client_balance_report.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.reports.client_balance_report.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.reports.client_balance_report.post>[0]
            options: Parameters<typeof client.api.v1.reports.client_balance_report.post>[1]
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
  const mutationDefaults = getPostApiV1ReportsClientBalanceReportMutationOptions<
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

export function getPostApiV1ReportsClientSalesReportMutationKey() {
  return ['api', '/api/v1/reports/client_sales_report', 'POST'] as const
}

export function getPostApiV1ReportsClientSalesReportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.client_sales_report.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.client_sales_report.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.reports.client_sales_report.post>[0]
      options: Parameters<typeof client.api.v1.reports.client_sales_report.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReportsClientSalesReportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.reports.client_sales_report.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ReportsClientSalesReport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.client_sales_report.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.reports.client_sales_report.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.reports.client_sales_report.post>[0]
            options: Parameters<typeof client.api.v1.reports.client_sales_report.post>[1]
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
  const mutationDefaults = getPostApiV1ReportsClientSalesReportMutationOptions<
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

export function getPostApiV1ReportsTaxSummaryReportMutationKey() {
  return ['api', '/api/v1/reports/tax_summary_report', 'POST'] as const
}

export function getPostApiV1ReportsTaxSummaryReportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.tax_summary_report.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.tax_summary_report.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.reports.tax_summary_report.post>[0]
      options: Parameters<typeof client.api.v1.reports.tax_summary_report.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReportsTaxSummaryReportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.reports.tax_summary_report.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ReportsTaxSummaryReport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.tax_summary_report.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.reports.tax_summary_report.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.reports.tax_summary_report.post>[0]
            options: Parameters<typeof client.api.v1.reports.tax_summary_report.post>[1]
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
  const mutationDefaults = getPostApiV1ReportsTaxSummaryReportMutationOptions<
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

export function getPostApiV1ReportsTaxPeriodReportMutationKey() {
  return ['api', '/api/v1/reports/tax_period_report', 'POST'] as const
}

export function getPostApiV1ReportsTaxPeriodReportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.tax_period_report.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.tax_period_report.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.reports.tax_period_report.post>[0]
      options: Parameters<typeof client.api.v1.reports.tax_period_report.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReportsTaxPeriodReportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.reports.tax_period_report.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ReportsTaxPeriodReport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.tax_period_report.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.reports.tax_period_report.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.reports.tax_period_report.post>[0]
            options: Parameters<typeof client.api.v1.reports.tax_period_report.post>[1]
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
  const mutationDefaults = getPostApiV1ReportsTaxPeriodReportMutationOptions<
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

export function getPostApiV1ReportsUserSalesReportMutationKey() {
  return ['api', '/api/v1/reports/user_sales_report', 'POST'] as const
}

export function getPostApiV1ReportsUserSalesReportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.user_sales_report.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.user_sales_report.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.reports.user_sales_report.post>[0]
      options: Parameters<typeof client.api.v1.reports.user_sales_report.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReportsUserSalesReportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.reports.user_sales_report.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ReportsUserSalesReport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.user_sales_report.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.reports.user_sales_report.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.reports.user_sales_report.post>[0]
            options: Parameters<typeof client.api.v1.reports.user_sales_report.post>[1]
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
  const mutationDefaults = getPostApiV1ReportsUserSalesReportMutationOptions<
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

export function getPostApiV1ReportsProjectsMutationKey() {
  return ['api', '/api/v1/reports/projects', 'POST'] as const
}

export function getPostApiV1ReportsProjectsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.projects.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.reports.projects.post>[0]
      options: Parameters<typeof client.api.v1.reports.projects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReportsProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.reports.projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ReportsProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.reports.projects.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.reports.projects.post>[0]
            options: Parameters<typeof client.api.v1.reports.projects.post>[1]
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
  const mutationDefaults = getPostApiV1ReportsProjectsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ReportsPreviewHashMutationKey() {
  return ['api', '/api/v1/reports/preview/{hash}', 'POST'] as const
}

export function getPostApiV1ReportsPreviewHashMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.reports.preview>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.reports.preview>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.reports.preview>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.reports.preview>['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.reports.preview>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReportsPreviewHashMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.reports
        .preview(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ReportsPreviewHash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.reports.preview>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.reports.preview>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.reports.preview>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.reports.preview>['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.reports.preview>['post']>[1]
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
  const mutationDefaults = getPostApiV1ReportsPreviewHashMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1ExportsPreviewHashMutationKey() {
  return ['api', '/api/v1/exports/preview/{hash}', 'POST'] as const
}

export function getPostApiV1ExportsPreviewHashMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.exports.preview>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.exports.preview>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.exports.preview>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.exports.preview>['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.exports.preview>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ExportsPreviewHashMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.exports
        .preview(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ExportsPreviewHash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.exports.preview>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.exports.preview>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.exports.preview>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.exports.preview>['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.exports.preview>['post']>[1]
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
  const mutationDefaults = getPostApiV1ExportsPreviewHashMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1SelfUpdateMutationKey() {
  return ['api', '/api/v1/self-update', 'POST'] as const
}

export function getPostApiV1SelfUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['self-update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['self-update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.v1)['self-update']['post']>[0]
      options: Parameters<(typeof client.api.v1)['self-update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SelfUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['self-update'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SelfUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['self-update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['self-update']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.api.v1)['self-update']['post']>[0]
            options: Parameters<(typeof client.api.v1)['self-update']['post']>[1]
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
  const mutationDefaults = getPostApiV1SelfUpdateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1SelfUpdateCheckVersionMutationKey() {
  return ['api', '/api/v1/self-update/check_version', 'POST'] as const
}

export function getPostApiV1SelfUpdateCheckVersionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['self-update']['check_version']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['self-update']['check_version']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.v1)['self-update']['check_version']['post']>[0]
      options: Parameters<(typeof client.api.v1)['self-update']['check_version']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SelfUpdateCheckVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['self-update'].check_version.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SelfUpdateCheckVersion<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['self-update']['check_version']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['self-update']['check_version']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.api.v1)['self-update']['check_version']['post']>[0]
            options: Parameters<(typeof client.api.v1)['self-update']['check_version']['post']>[1]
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
  const mutationDefaults = getPostApiV1SelfUpdateCheckVersionMutationOptions<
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

export function getApiV1StaticsQueryKey(options: Parameters<typeof client.api.v1.statics.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/statics', keyArgs] as const
}

export function getApiV1StaticsQueryOptions(
  options: Parameters<typeof client.api.v1.statics.get>[0],
) {
  return {
    queryKey: getApiV1StaticsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.statics.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Statics<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.statics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.statics.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.statics.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.statics.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1StaticsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.statics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1StaticsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.statics.get({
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

export function getApiV1SubscriptionsQueryKey(
  options: Parameters<typeof client.api.v1.subscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/subscriptions', keyArgs] as const
}

export function getApiV1SubscriptionsQueryOptions(
  options: Parameters<typeof client.api.v1.subscriptions.get>[0],
) {
  return {
    queryKey: getApiV1SubscriptionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.subscriptions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Subscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.subscriptions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.subscriptions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.subscriptions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1SubscriptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1SubscriptionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.subscriptions.get({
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

export function getPostApiV1SubscriptionsMutationKey() {
  return ['api', '/api/v1/subscriptions', 'POST'] as const
}

export function getPostApiV1SubscriptionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.subscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.subscriptions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.subscriptions.post>[0]
      options: Parameters<typeof client.api.v1.subscriptions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.subscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Subscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.subscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.subscriptions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.subscriptions.post>[0]
            options: Parameters<typeof client.api.v1.subscriptions.post>[1]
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
  const mutationDefaults = getPostApiV1SubscriptionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1SubscriptionsCreateQueryKey(
  options: Parameters<typeof client.api.v1.subscriptions.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/subscriptions/create', keyArgs] as const
}

export function getApiV1SubscriptionsCreateQueryOptions(
  options: Parameters<typeof client.api.v1.subscriptions.create.get>[0],
) {
  return {
    queryKey: getApiV1SubscriptionsCreateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.subscriptions.create.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1SubscriptionsCreate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.subscriptions.create.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.subscriptions.create.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.subscriptions.create.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.subscriptions.create.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1SubscriptionsCreateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.subscriptions.create.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1SubscriptionsCreateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.subscriptions.create.get({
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

export function getApiV1SubscriptionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.subscriptions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/subscriptions/{id}', toValue(params), keyArgs] as const
}

export function getApiV1SubscriptionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.subscriptions>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1SubscriptionsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1SubscriptionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1SubscriptionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.subscriptions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1SubscriptionsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .subscriptions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1SubscriptionsIdMutationKey() {
  return ['api', '/api/v1/subscriptions/{id}', 'PUT'] as const
}

export function getPutApiV1SubscriptionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.subscriptions>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.subscriptions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1SubscriptionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.subscriptions(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1SubscriptionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.subscriptions>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.subscriptions>['put']>[1]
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
  const mutationDefaults = getPutApiV1SubscriptionsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV1SubscriptionsIdMutationKey() {
  return ['api', '/api/v1/subscriptions/{id}', 'DELETE'] as const
}

export function getDeleteApiV1SubscriptionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.subscriptions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1SubscriptionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1SubscriptionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.subscriptions>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1SubscriptionsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1SubscriptionsIdEditQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.subscriptions>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/subscriptions/{id}/edit', toValue(params), keyArgs] as const
}

export function getApiV1SubscriptionsIdEditQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.subscriptions>['edit']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1SubscriptionsIdEditQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .subscriptions(toValue(params))
        .edit.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1SubscriptionsIdEdit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['edit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['edit']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.subscriptions>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['edit']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['edit']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1SubscriptionsIdEditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.subscriptions>['edit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1SubscriptionsIdEditQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .subscriptions(toValue(params))
          .edit.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1SubscriptionsBulkMutationKey() {
  return ['api', '/api/v1/subscriptions/bulk', 'POST'] as const
}

export function getPostApiV1SubscriptionsBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.subscriptions.bulk.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.subscriptions.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.subscriptions.bulk.post>[0]
      options: Parameters<typeof client.api.v1.subscriptions.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SubscriptionsBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.subscriptions.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SubscriptionsBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.subscriptions.bulk.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.subscriptions.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.subscriptions.bulk.post>[0]
            options: Parameters<typeof client.api.v1.subscriptions.bulk.post>[1]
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
  const mutationDefaults = getPostApiV1SubscriptionsBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1SchedulerQueryKey() {
  return ['api', '/api/v1/scheduler'] as const
}

export function getApiV1SchedulerQueryOptions(
  options: Parameters<typeof client.api.v1.scheduler.get>[0],
) {
  return {
    queryKey: getApiV1SchedulerQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.scheduler.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Scheduler<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.scheduler.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.scheduler.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.scheduler.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.scheduler.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1SchedulerQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.scheduler.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1SchedulerQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.scheduler.get({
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

export function getPostApiV1SupportMessagesSendMutationKey() {
  return ['api', '/api/v1/support/messages/send', 'POST'] as const
}

export function getPostApiV1SupportMessagesSendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.support.messages.send.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.support.messages.send.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.support.messages.send.post>[0]
      options: Parameters<typeof client.api.v1.support.messages.send.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SupportMessagesSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.support.messages.send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1SupportMessagesSend<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.support.messages.send.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.support.messages.send.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.support.messages.send.post>[0]
            options: Parameters<typeof client.api.v1.support.messages.send.post>[1]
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
  const mutationDefaults = getPostApiV1SupportMessagesSendMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1SystemLogsQueryKey(
  options: Parameters<typeof client.api.v1.system_logs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/system_logs', keyArgs] as const
}

export function getApiV1SystemLogsQueryOptions(
  options: Parameters<typeof client.api.v1.system_logs.get>[0],
) {
  return {
    queryKey: getApiV1SystemLogsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.system_logs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1SystemLogs<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.system_logs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.system_logs.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.system_logs.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.system_logs.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1SystemLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.system_logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1SystemLogsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.system_logs.get({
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

export function getApiV1SystemLogsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.system_logs>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.system_logs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/system_logs/{id}', toValue(params), keyArgs] as const
}

export function getApiV1SystemLogsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.system_logs>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.system_logs>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1SystemLogsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .system_logs(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1SystemLogsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.system_logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.system_logs>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.system_logs>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.system_logs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.system_logs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1SystemLogsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.system_logs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1SystemLogsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .system_logs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1TaskSchedulersQueryKey() {
  return ['api', '/api/v1/task_schedulers'] as const
}

export function getApiV1TaskSchedulersQueryOptions(
  options: Parameters<typeof client.api.v1.task_schedulers.get>[0],
) {
  return {
    queryKey: getApiV1TaskSchedulersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.task_schedulers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TaskSchedulers<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.task_schedulers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.task_schedulers.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.task_schedulers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.task_schedulers.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TaskSchedulersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.task_schedulers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1TaskSchedulersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.task_schedulers.get({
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

export function getPostApiV1TaskSchedulersMutationKey() {
  return ['api', '/api/v1/task_schedulers', 'POST'] as const
}

export function getPostApiV1TaskSchedulersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.task_schedulers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.task_schedulers.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.task_schedulers.post>[0]
      options: Parameters<typeof client.api.v1.task_schedulers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TaskSchedulersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.task_schedulers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1TaskSchedulers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.task_schedulers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.task_schedulers.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.task_schedulers.post>[0]
            options: Parameters<typeof client.api.v1.task_schedulers.post>[1]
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
  const mutationDefaults = getPostApiV1TaskSchedulersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1TaskSchedulersCreateQueryKey(
  options: Parameters<typeof client.api.v1.task_schedulers.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/task_schedulers/create', keyArgs] as const
}

export function getApiV1TaskSchedulersCreateQueryOptions(
  options: Parameters<typeof client.api.v1.task_schedulers.create.get>[0],
) {
  return {
    queryKey: getApiV1TaskSchedulersCreateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.task_schedulers.create.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TaskSchedulersCreate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.task_schedulers.create.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.task_schedulers.create.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.task_schedulers.create.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.task_schedulers.create.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TaskSchedulersCreateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.task_schedulers.create.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1TaskSchedulersCreateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.task_schedulers.create.get({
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

export function getApiV1TaskSchedulersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.task_schedulers>[0]>,
) {
  return ['api', '/api/v1/task_schedulers/{id}', toValue(params)] as const
}

export function getApiV1TaskSchedulersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.task_schedulers>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.task_schedulers>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1TaskSchedulersIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .task_schedulers(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TaskSchedulersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.task_schedulers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.task_schedulers>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.task_schedulers>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.task_schedulers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.task_schedulers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TaskSchedulersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.task_schedulers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1TaskSchedulersIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .task_schedulers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1TaskSchedulersIdMutationKey() {
  return ['api', '/api/v1/task_schedulers/{id}', 'PUT'] as const
}

export function getPutApiV1TaskSchedulersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.task_schedulers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.task_schedulers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.task_schedulers>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.task_schedulers>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.task_schedulers>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1TaskSchedulersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .task_schedulers(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1TaskSchedulersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.task_schedulers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.task_schedulers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.task_schedulers>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.task_schedulers>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.task_schedulers>['put']>[1]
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
  const mutationDefaults = getPutApiV1TaskSchedulersIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV1TaskSchedulersIdMutationKey() {
  return ['api', '/api/v1/task_schedulers/{id}', 'DELETE'] as const
}

export function getDeleteApiV1TaskSchedulersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.task_schedulers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.task_schedulers>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.task_schedulers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.task_schedulers>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.task_schedulers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1TaskSchedulersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .task_schedulers(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1TaskSchedulersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.task_schedulers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.task_schedulers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.task_schedulers>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.task_schedulers>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.task_schedulers>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1TaskSchedulersIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1TaskSchedulersIdEditQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.task_schedulers>[0]>,
) {
  return ['api', '/api/v1/task_schedulers/{id}/edit', toValue(params)] as const
}

export function getApiV1TaskSchedulersIdEditQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.task_schedulers>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.task_schedulers>['edit']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1TaskSchedulersIdEditQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .task_schedulers(toValue(params))
        .edit.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TaskSchedulersIdEdit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.task_schedulers>['edit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.task_schedulers>['edit']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.task_schedulers>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.task_schedulers>['edit']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.task_schedulers>['edit']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TaskSchedulersIdEditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.task_schedulers>['edit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1TaskSchedulersIdEditQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .task_schedulers(toValue(params))
          .edit.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1TaskSchedulersBulkMutationKey() {
  return ['api', '/api/v1/task_schedulers/bulk', 'POST'] as const
}

export function getPostApiV1TaskSchedulersBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.task_schedulers.bulk.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.task_schedulers.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.task_schedulers.bulk.post>[0]
      options: Parameters<typeof client.api.v1.task_schedulers.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TaskSchedulersBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.task_schedulers.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1TaskSchedulersBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.task_schedulers.bulk.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.task_schedulers.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.task_schedulers.bulk.post>[0]
            options: Parameters<typeof client.api.v1.task_schedulers.bulk.post>[1]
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
  const mutationDefaults = getPostApiV1TaskSchedulersBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1TaskStatusesQueryKey(
  options: Parameters<typeof client.api.v1.task_statuses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/task_statuses', keyArgs] as const
}

export function getApiV1TaskStatusesQueryOptions(
  options: Parameters<typeof client.api.v1.task_statuses.get>[0],
) {
  return {
    queryKey: getApiV1TaskStatusesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.task_statuses.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TaskStatuses<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.task_statuses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.task_statuses.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.task_statuses.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.task_statuses.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TaskStatusesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.task_statuses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1TaskStatusesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.task_statuses.get({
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

export function getPostApiV1TaskStatusesMutationKey() {
  return ['api', '/api/v1/task_statuses', 'POST'] as const
}

export function getPostApiV1TaskStatusesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.task_statuses.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.task_statuses.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.task_statuses.post>[0]
      options: Parameters<typeof client.api.v1.task_statuses.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TaskStatusesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.task_statuses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1TaskStatuses<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.task_statuses.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.task_statuses.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.task_statuses.post>[0]
            options: Parameters<typeof client.api.v1.task_statuses.post>[1]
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
  const mutationDefaults = getPostApiV1TaskStatusesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1TaskStatusesCreateQueryKey(
  options: Parameters<typeof client.api.v1.task_statuses.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/task_statuses/create', keyArgs] as const
}

export function getApiV1TaskStatusesCreateQueryOptions(
  options: Parameters<typeof client.api.v1.task_statuses.create.get>[0],
) {
  return {
    queryKey: getApiV1TaskStatusesCreateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.task_statuses.create.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TaskStatusesCreate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.task_statuses.create.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.task_statuses.create.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.task_statuses.create.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.task_statuses.create.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TaskStatusesCreateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.task_statuses.create.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1TaskStatusesCreateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.task_statuses.create.get({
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

export function getApiV1TaskStatusesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.task_statuses>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.task_statuses>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/task_statuses/{id}', toValue(params), keyArgs] as const
}

export function getApiV1TaskStatusesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.task_statuses>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.task_statuses>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1TaskStatusesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .task_statuses(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TaskStatusesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.task_statuses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.task_statuses>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.task_statuses>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.task_statuses>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.task_statuses>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TaskStatusesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.task_statuses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1TaskStatusesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .task_statuses(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1TaskStatusesIdMutationKey() {
  return ['api', '/api/v1/task_statuses/{id}', 'PUT'] as const
}

export function getPutApiV1TaskStatusesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.task_statuses>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.task_statuses>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.task_statuses>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.task_statuses>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.task_statuses>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1TaskStatusesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.task_statuses(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1TaskStatusesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.task_statuses>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.task_statuses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.task_statuses>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.task_statuses>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.task_statuses>['put']>[1]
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
  const mutationDefaults = getPutApiV1TaskStatusesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1TaskStatusesIdMutationKey() {
  return ['api', '/api/v1/task_statuses/{id}', 'DELETE'] as const
}

export function getDeleteApiV1TaskStatusesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.task_statuses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.task_statuses>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.task_statuses>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.task_statuses>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.task_statuses>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1TaskStatusesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .task_statuses(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1TaskStatusesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.task_statuses>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.task_statuses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.task_statuses>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.task_statuses>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.task_statuses>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1TaskStatusesIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1TaskStatusesIdEditQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.task_statuses>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.task_statuses>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/task_statuses/{id}/edit', toValue(params), keyArgs] as const
}

export function getApiV1TaskStatusesIdEditQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.task_statuses>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.task_statuses>['edit']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1TaskStatusesIdEditQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .task_statuses(toValue(params))
        .edit.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TaskStatusesIdEdit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.task_statuses>['edit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.task_statuses>['edit']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.task_statuses>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.task_statuses>['edit']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.task_statuses>['edit']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TaskStatusesIdEditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.task_statuses>['edit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1TaskStatusesIdEditQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .task_statuses(toValue(params))
          .edit.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1TaskStatusesBulkMutationKey() {
  return ['api', '/api/v1/task_statuses/bulk', 'POST'] as const
}

export function getPostApiV1TaskStatusesBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.task_statuses.bulk.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.task_statuses.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.task_statuses.bulk.post>[0]
      options: Parameters<typeof client.api.v1.task_statuses.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TaskStatusesBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.task_statuses.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1TaskStatusesBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.task_statuses.bulk.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.task_statuses.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.task_statuses.bulk.post>[0]
            options: Parameters<typeof client.api.v1.task_statuses.bulk.post>[1]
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
  const mutationDefaults = getPostApiV1TaskStatusesBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1TaxRatesQueryKey(
  options?: Parameters<typeof client.api.v1.tax_rates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tax_rates', keyArgs] as const
}

export function getApiV1TaxRatesQueryOptions(
  options?: Parameters<typeof client.api.v1.tax_rates.get>[0],
) {
  return {
    queryKey: getApiV1TaxRatesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.tax_rates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TaxRates<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.tax_rates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tax_rates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.tax_rates.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.tax_rates.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1TaxRatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.tax_rates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1TaxRatesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.tax_rates.get({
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

export function getPostApiV1TaxRatesMutationKey() {
  return ['api', '/api/v1/tax_rates', 'POST'] as const
}

export function getPostApiV1TaxRatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tax_rates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.tax_rates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.tax_rates.post>[0]
      options: Parameters<typeof client.api.v1.tax_rates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TaxRatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.tax_rates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1TaxRates<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tax_rates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.tax_rates.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.tax_rates.post>[0]
            options: Parameters<typeof client.api.v1.tax_rates.post>[1]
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
  const mutationDefaults = getPostApiV1TaxRatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1TaxRatesCreateQueryKey() {
  return ['api', '/api/v1/tax_rates/create'] as const
}

export function getApiV1TaxRatesCreateQueryOptions(
  options: Parameters<typeof client.api.v1.tax_rates.create.get>[0],
) {
  return {
    queryKey: getApiV1TaxRatesCreateQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.tax_rates.create.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TaxRatesCreate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.tax_rates.create.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tax_rates.create.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.tax_rates.create.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.tax_rates.create.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TaxRatesCreateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.tax_rates.create.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1TaxRatesCreateQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.tax_rates.create.get({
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

export function getApiV1TaxRatesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tax_rates>[0]>,
) {
  return ['api', '/api/v1/tax_rates/{id}', toValue(params)] as const
}

export function getApiV1TaxRatesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tax_rates>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.tax_rates>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1TaxRatesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .tax_rates(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TaxRatesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tax_rates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tax_rates>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tax_rates>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tax_rates>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tax_rates>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TaxRatesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.tax_rates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1TaxRatesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .tax_rates(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1TaxRatesIdMutationKey() {
  return ['api', '/api/v1/tax_rates/{id}', 'PUT'] as const
}

export function getPutApiV1TaxRatesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tax_rates>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tax_rates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.tax_rates>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.tax_rates>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.tax_rates>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1TaxRatesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.tax_rates(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1TaxRatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tax_rates>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tax_rates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tax_rates>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.tax_rates>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.tax_rates>['put']>[1]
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
  const mutationDefaults = getPutApiV1TaxRatesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1TaxRatesIdMutationKey() {
  return ['api', '/api/v1/tax_rates/{id}', 'DELETE'] as const
}

export function getDeleteApiV1TaxRatesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tax_rates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tax_rates>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.tax_rates>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.tax_rates>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.tax_rates>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1TaxRatesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.tax_rates(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1TaxRatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tax_rates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tax_rates>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tax_rates>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.tax_rates>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.tax_rates>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1TaxRatesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1TaxRatesIdEditQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tax_rates>[0]>,
) {
  return ['api', '/api/v1/tax_rates/{id}/edit', toValue(params)] as const
}

export function getApiV1TaxRatesIdEditQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tax_rates>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.tax_rates>['edit']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1TaxRatesIdEditQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .tax_rates(toValue(params))
        .edit.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TaxRatesIdEdit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tax_rates>['edit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tax_rates>['edit']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tax_rates>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tax_rates>['edit']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tax_rates>['edit']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TaxRatesIdEditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.tax_rates>['edit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1TaxRatesIdEditQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .tax_rates(toValue(params))
          .edit.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1TaxRatesBulkMutationKey() {
  return ['api', '/api/v1/tax_rates/bulk', 'POST'] as const
}

export function getPostApiV1TaxRatesBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tax_rates.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.tax_rates.bulk.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.tax_rates.bulk.post>[0]
      options: Parameters<typeof client.api.v1.tax_rates.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TaxRatesBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.tax_rates.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1TaxRatesBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tax_rates.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.tax_rates.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.tax_rates.bulk.post>[0]
            options: Parameters<typeof client.api.v1.tax_rates.bulk.post>[1]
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
  const mutationDefaults = getPostApiV1TaxRatesBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1TemplatesMutationKey() {
  return ['api', '/api/v1/templates', 'POST'] as const
}

export function getPostApiV1TemplatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.templates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.templates.post>[0]
      options: Parameters<typeof client.api.v1.templates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.templates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Templates<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.templates.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.templates.post>[0]
            options: Parameters<typeof client.api.v1.templates.post>[1]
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
  const mutationDefaults = getPostApiV1TemplatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1TemplatesPreviewHashMutationKey() {
  return ['api', '/api/v1/templates/preview/{hash}', 'POST'] as const
}

export function getPostApiV1TemplatesPreviewHashMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.templates.preview>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.templates.preview>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.templates.preview>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.templates.preview>['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.templates.preview>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TemplatesPreviewHashMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.templates
        .preview(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1TemplatesPreviewHash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.templates.preview>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.templates.preview>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.templates.preview>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.templates.preview>['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.templates.preview>['post']>[1]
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
  const mutationDefaults = getPostApiV1TemplatesPreviewHashMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1SearchMutationKey() {
  return ['api', '/api/v1/search', 'POST'] as const
}

export function getPostApiV1SearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.search.post>[0]
      options: Parameters<typeof client.api.v1.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Search<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.search.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.search.post>[0]
            options: Parameters<typeof client.api.v1.search.post>[1]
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
  const mutationDefaults = getPostApiV1SearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1TokensQueryKey(options: Parameters<typeof client.api.v1.tokens.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tokens', keyArgs] as const
}

export function getApiV1TokensQueryOptions(
  options: Parameters<typeof client.api.v1.tokens.get>[0],
) {
  return {
    queryKey: getApiV1TokensQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.tokens.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Tokens<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.tokens.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tokens.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.tokens.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.tokens.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1TokensQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.tokens.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1TokensQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.tokens.get({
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

export function getPostApiV1TokensMutationKey() {
  return ['api', '/api/v1/tokens', 'POST'] as const
}

export function getPostApiV1TokensMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tokens.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.tokens.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.tokens.post>[0]
      options: Parameters<typeof client.api.v1.tokens.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.tokens.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Tokens<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tokens.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.tokens.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.tokens.post>[0]
            options: Parameters<typeof client.api.v1.tokens.post>[1]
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
  const mutationDefaults = getPostApiV1TokensMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1TokensIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tokens>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.tokens>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tokens/{id}', toValue(params), keyArgs] as const
}

export function getApiV1TokensIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tokens>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.tokens>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1TokensIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .tokens(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TokensId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tokens>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tokens>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tokens>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tokens>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tokens>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TokensIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.tokens>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1TokensIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .tokens(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1TokensIdMutationKey() {
  return ['api', '/api/v1/tokens/{id}', 'PUT'] as const
}

export function getPutApiV1TokensIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tokens>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tokens>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.tokens>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.tokens>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.tokens>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1TokensIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.tokens(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1TokensId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tokens>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tokens>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tokens>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.tokens>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.tokens>['put']>[1]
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
  const mutationDefaults = getPutApiV1TokensIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1TokensIdMutationKey() {
  return ['api', '/api/v1/tokens/{id}', 'DELETE'] as const
}

export function getDeleteApiV1TokensIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tokens>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tokens>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.tokens>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.tokens>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.tokens>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1TokensIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.tokens(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1TokensId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tokens>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tokens>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tokens>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.tokens>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.tokens>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1TokensIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1TokensIdEditQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tokens>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.tokens>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tokens/{id}/edit', toValue(params), keyArgs] as const
}

export function getApiV1TokensIdEditQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tokens>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.tokens>['edit']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1TokensIdEditQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .tokens(toValue(params))
        .edit.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TokensIdEdit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tokens>['edit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tokens>['edit']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tokens>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tokens>['edit']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tokens>['edit']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TokensIdEditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.tokens>['edit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1TokensIdEditQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .tokens(toValue(params))
          .edit.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1TokensCreateQueryKey(
  options: Parameters<typeof client.api.v1.tokens.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tokens/create', keyArgs] as const
}

export function getApiV1TokensCreateQueryOptions(
  options: Parameters<typeof client.api.v1.tokens.create.get>[0],
) {
  return {
    queryKey: getApiV1TokensCreateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.tokens.create.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TokensCreate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.tokens.create.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tokens.create.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.tokens.create.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.tokens.create.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TokensCreateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.tokens.create.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1TokensCreateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.tokens.create.get({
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

export function getPostApiV1TokensBulkMutationKey() {
  return ['api', '/api/v1/tokens/bulk', 'POST'] as const
}

export function getPostApiV1TokensBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tokens.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.tokens.bulk.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.tokens.bulk.post>[0]
      options: Parameters<typeof client.api.v1.tokens.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TokensBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.tokens.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1TokensBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tokens.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.tokens.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.tokens.bulk.post>[0]
            options: Parameters<typeof client.api.v1.tokens.bulk.post>[1]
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
  const mutationDefaults = getPostApiV1TokensBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1UsersQueryKey(options: Parameters<typeof client.api.v1.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users', keyArgs] as const
}

export function getApiV1UsersQueryOptions(options: Parameters<typeof client.api.v1.users.get>[0]) {
  return {
    queryKey: getApiV1UsersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.users.get({
        ...options,
        fetch: { ...options.fetch, signal },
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
  options: {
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
    options: Parameters<typeof client.api.v1.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1UsersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.users.get({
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

export function getPostApiV1UsersMutationKey() {
  return ['api', '/api/v1/users', 'POST'] as const
}

export function getPostApiV1UsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.users.post>[0]
      options: Parameters<typeof client.api.v1.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Users<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.users.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.users.post>[0]
            options: Parameters<typeof client.api.v1.users.post>[1]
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
  const mutationDefaults = getPostApiV1UsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1UsersCreateQueryKey(
  options: Parameters<typeof client.api.v1.users.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users/create', keyArgs] as const
}

export function getApiV1UsersCreateQueryOptions(
  options: Parameters<typeof client.api.v1.users.create.get>[0],
) {
  return {
    queryKey: getApiV1UsersCreateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.users.create.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1UsersCreate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.users.create.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.create.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.users.create.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.users.create.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1UsersCreateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.users.create.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1UsersCreateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.users.create.get({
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

export function getApiV1UsersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.users>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users/{id}', toValue(params), keyArgs] as const
}

export function getApiV1UsersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.users>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.users>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1UsersIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .users(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1UsersId<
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
  options: {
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
          ReturnType<typeof getApiV1UsersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1UsersIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1UsersIdMutationKey() {
  return ['api', '/api/v1/users/{id}', 'PUT'] as const
}

export function getPutApiV1UsersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.users>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.users>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1UsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1UsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.users>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.users>['put']>[1]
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
  const mutationDefaults = getPutApiV1UsersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1UsersBulkMutationKey() {
  return ['api', '/api/v1/users/bulk', 'POST'] as const
}

export function getPostApiV1UsersBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.users.bulk.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.users.bulk.post>[0]
      options: Parameters<typeof client.api.v1.users.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.users.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.users.bulk.post>[0]
            options: Parameters<typeof client.api.v1.users.bulk.post>[1]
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
  const mutationDefaults = getPostApiV1UsersBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1UsersUserDetachFromCompanyMutationKey() {
  return ['api', '/api/v1/users/{user}/detach_from_company', 'DELETE'] as const
}

export function getDeleteApiV1UsersUserDetachFromCompanyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['detach_from_company']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['detach_from_company']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.users>['detach_from_company']['delete']>[0]
      options: Parameters<
        ReturnType<typeof client.api.v1.users>['detach_from_company']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1UsersUserDetachFromCompanyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .users(toValue(params))
        .detach_from_company.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1UsersUserDetachFromCompany<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['detach_from_company']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.users>['detach_from_company']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.v1.users>['detach_from_company']['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.users>['detach_from_company']['delete']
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
  const mutationDefaults = getDeleteApiV1UsersUserDetachFromCompanyMutationOptions<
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

export function getPostApiV1UsersUserInviteMutationKey() {
  return ['api', '/api/v1/users/{user}/invite', 'POST'] as const
}

export function getPostApiV1UsersUserInviteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['invite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['invite']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.users>['invite']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.users>['invite']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UsersUserInviteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.users(toValue(params)).invite.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UsersUserInvite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['invite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['invite']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.users>['invite']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.users>['invite']['post']>[1]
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
  const mutationDefaults = getPostApiV1UsersUserInviteMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1UserUserReconfirmMutationKey() {
  return ['api', '/api/v1/user/{user}/reconfirm', 'POST'] as const
}

export function getPostApiV1UserUserReconfirmMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.user>['reconfirm']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.user>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.user>['reconfirm']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.user>['reconfirm']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.user>['reconfirm']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1UserUserReconfirmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .user(toValue(params))
        .reconfirm.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1UserUserReconfirm<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.user>['reconfirm']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.user>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.user>['reconfirm']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.user>['reconfirm']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.user>['reconfirm']['post']>[1]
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
  const mutationDefaults = getPostApiV1UserUserReconfirmMutationOptions<TError, TOnMutateResult>(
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

export function getWebcronQueryKey() {
  return ['webcron', '/webcron'] as const
}

export function getWebcronQueryOptions(options: Parameters<typeof client.webcron.get>[0]) {
  return {
    queryKey: getWebcronQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.webcron.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWebcron<
  TData = Extract<Awaited<ReturnType<typeof client.webcron.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.webcron.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.webcron.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.webcron.get>>, { error: null }>['data'],
          ReturnType<typeof getWebcronQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.webcron.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWebcronQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.webcron.get({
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

export function getApiV1WebhooksQueryKey(
  options: Parameters<typeof client.api.v1.webhooks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/webhooks', keyArgs] as const
}

export function getApiV1WebhooksQueryOptions(
  options: Parameters<typeof client.api.v1.webhooks.get>[0],
) {
  return {
    queryKey: getApiV1WebhooksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.webhooks.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Webhooks<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.webhooks.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.webhooks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.webhooks.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1WebhooksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1WebhooksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.webhooks.get({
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

export function getPostApiV1WebhooksMutationKey() {
  return ['api', '/api/v1/webhooks', 'POST'] as const
}

export function getPostApiV1WebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.webhooks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.webhooks.post>[0]
      options: Parameters<typeof client.api.v1.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1WebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Webhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.webhooks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.webhooks.post>[0]
            options: Parameters<typeof client.api.v1.webhooks.post>[1]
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
  const mutationDefaults = getPostApiV1WebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1WebhooksIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.webhooks>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.webhooks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/webhooks/{id}', toValue(params), keyArgs] as const
}

export function getApiV1WebhooksIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.webhooks>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.webhooks>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1WebhooksIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .webhooks(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WebhooksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.webhooks>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.webhooks>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.webhooks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.webhooks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WebhooksIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1WebhooksIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .webhooks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1WebhooksIdMutationKey() {
  return ['api', '/api/v1/webhooks/{id}', 'PUT'] as const
}

export function getPutApiV1WebhooksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.webhooks>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.webhooks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.webhooks>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.webhooks>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.webhooks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1WebhooksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.webhooks(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1WebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.webhooks>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.webhooks>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.webhooks>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.webhooks>['put']>[1]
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
  const mutationDefaults = getPutApiV1WebhooksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1WebhooksIdMutationKey() {
  return ['api', '/api/v1/webhooks/{id}', 'DELETE'] as const
}

export function getDeleteApiV1WebhooksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.webhooks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.webhooks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.webhooks>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.webhooks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1WebhooksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.webhooks(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1WebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.webhooks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.webhooks>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.webhooks>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1WebhooksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1WebhooksIdEditQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.webhooks>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.webhooks>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/webhooks/{id}/edit', toValue(params), keyArgs] as const
}

export function getApiV1WebhooksIdEditQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.webhooks>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.webhooks>['edit']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1WebhooksIdEditQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .webhooks(toValue(params))
        .edit.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WebhooksIdEdit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.webhooks>['edit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.webhooks>['edit']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.webhooks>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.webhooks>['edit']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.webhooks>['edit']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WebhooksIdEditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.webhooks>['edit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1WebhooksIdEditQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .webhooks(toValue(params))
          .edit.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1WebhooksCreateQueryKey(
  options: Parameters<typeof client.api.v1.webhooks.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/webhooks/create', keyArgs] as const
}

export function getApiV1WebhooksCreateQueryOptions(
  options: Parameters<typeof client.api.v1.webhooks.create.get>[0],
) {
  return {
    queryKey: getApiV1WebhooksCreateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.webhooks.create.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1WebhooksCreate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.webhooks.create.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.webhooks.create.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.webhooks.create.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.webhooks.create.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1WebhooksCreateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.webhooks.create.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1WebhooksCreateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.webhooks.create.get({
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

export function getPostApiV1WebhooksBulkMutationKey() {
  return ['api', '/api/v1/webhooks/bulk', 'POST'] as const
}

export function getPostApiV1WebhooksBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.webhooks.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.webhooks.bulk.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.webhooks.bulk.post>[0]
      options: Parameters<typeof client.api.v1.webhooks.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1WebhooksBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.webhooks.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1WebhooksBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.webhooks.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.webhooks.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.webhooks.bulk.post>[0]
            options: Parameters<typeof client.api.v1.webhooks.bulk.post>[1]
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
  const mutationDefaults = getPostApiV1WebhooksBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ReportsVendorsMutationKey() {
  return ['api', '/api/v1/reports/vendors', 'POST'] as const
}

export function getPostApiV1ReportsVendorsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.vendors.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.vendors.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.reports.vendors.post>[0]
      options: Parameters<typeof client.api.v1.reports.vendors.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReportsVendorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.reports.vendors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ReportsVendors<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.vendors.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.reports.vendors.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.reports.vendors.post>[0]
            options: Parameters<typeof client.api.v1.reports.vendors.post>[1]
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
  const mutationDefaults = getPostApiV1ReportsVendorsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ReportsPurchaseOrdersMutationKey() {
  return ['api', '/api/v1/reports/purchase_orders', 'POST'] as const
}

export function getPostApiV1ReportsPurchaseOrdersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.purchase_orders.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.purchase_orders.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.reports.purchase_orders.post>[0]
      options: Parameters<typeof client.api.v1.reports.purchase_orders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReportsPurchaseOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.reports.purchase_orders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ReportsPurchaseOrders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.purchase_orders.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.reports.purchase_orders.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.reports.purchase_orders.post>[0]
            options: Parameters<typeof client.api.v1.reports.purchase_orders.post>[1]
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
  const mutationDefaults = getPostApiV1ReportsPurchaseOrdersMutationOptions<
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

export function getPostApiV1ReportsPurchaseOrderItemsMutationKey() {
  return ['api', '/api/v1/reports/purchase_order_items', 'POST'] as const
}

export function getPostApiV1ReportsPurchaseOrderItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.purchase_order_items.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.purchase_order_items.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.reports.purchase_order_items.post>[0]
      options: Parameters<typeof client.api.v1.reports.purchase_order_items.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReportsPurchaseOrderItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.reports.purchase_order_items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ReportsPurchaseOrderItems<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.purchase_order_items.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.reports.purchase_order_items.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.reports.purchase_order_items.post>[0]
            options: Parameters<typeof client.api.v1.reports.purchase_order_items.post>[1]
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
  const mutationDefaults = getPostApiV1ReportsPurchaseOrderItemsMutationOptions<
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

export function getPostApiV1ReportsRecurringInvoiceItemsMutationKey() {
  return ['api', '/api/v1/reports/recurring_invoice_items', 'POST'] as const
}

export function getPostApiV1ReportsRecurringInvoiceItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.recurring_invoice_items.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.recurring_invoice_items.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.reports.recurring_invoice_items.post>[0]
      options: Parameters<typeof client.api.v1.reports.recurring_invoice_items.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReportsRecurringInvoiceItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.reports.recurring_invoice_items.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ReportsRecurringInvoiceItems<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.recurring_invoice_items.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.reports.recurring_invoice_items.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.reports.recurring_invoice_items.post>[0]
            options: Parameters<typeof client.api.v1.reports.recurring_invoice_items.post>[1]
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
  const mutationDefaults = getPostApiV1ReportsRecurringInvoiceItemsMutationOptions<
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

export function getPostApiV1ReportsLocationsMutationKey() {
  return ['api', '/api/v1/reports/locations', 'POST'] as const
}

export function getPostApiV1ReportsLocationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.locations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.locations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.reports.locations.post>[0]
      options: Parameters<typeof client.api.v1.reports.locations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReportsLocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.reports.locations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ReportsLocations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.locations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.reports.locations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.reports.locations.post>[0]
            options: Parameters<typeof client.api.v1.reports.locations.post>[1]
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
  const mutationDefaults = getPostApiV1ReportsLocationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ReportsClientLocationsMutationKey() {
  return ['api', '/api/v1/reports/client_locations', 'POST'] as const
}

export function getPostApiV1ReportsClientLocationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.client_locations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.client_locations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.reports.client_locations.post>[0]
      options: Parameters<typeof client.api.v1.reports.client_locations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReportsClientLocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.reports.client_locations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ReportsClientLocations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.client_locations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.reports.client_locations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.reports.client_locations.post>[0]
            options: Parameters<typeof client.api.v1.reports.client_locations.post>[1]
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
  const mutationDefaults = getPostApiV1ReportsClientLocationsMutationOptions<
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

export function getApiV1SubscriptionsStepsQueryKey() {
  return ['api', '/api/v1/subscriptions/steps'] as const
}

export function getApiV1SubscriptionsStepsQueryOptions(
  options: Parameters<typeof client.api.v1.subscriptions.steps.get>[0],
) {
  return {
    queryKey: getApiV1SubscriptionsStepsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.subscriptions.steps.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1SubscriptionsSteps<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.subscriptions.steps.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.subscriptions.steps.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.subscriptions.steps.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.subscriptions.steps.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1SubscriptionsStepsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.subscriptions.steps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1SubscriptionsStepsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.subscriptions.steps.get({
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

export function getPostApiV1RefreshReactMutationKey() {
  return ['api', '/api/v1/refresh_react', 'POST'] as const
}

export function getPostApiV1RefreshReactMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.refresh_react.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.refresh_react.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.refresh_react.post>[0]
      options: Parameters<typeof client.api.v1.refresh_react.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RefreshReactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.refresh_react.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RefreshReact<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.refresh_react.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.refresh_react.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.refresh_react.post>[0]
            options: Parameters<typeof client.api.v1.refresh_react.post>[1]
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
  const mutationDefaults = getPostApiV1RefreshReactMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1LoginPrecheckMutationKey() {
  return ['api', '/api/v1/login/precheck', 'POST'] as const
}

export function getPostApiV1LoginPrecheckMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.login.precheck.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.login.precheck.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.login.precheck.post>[0]
      options: Parameters<typeof client.api.v1.login.precheck.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LoginPrecheckMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.login.precheck.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LoginPrecheck<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.login.precheck.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.login.precheck.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.login.precheck.post>[0]
            options: Parameters<typeof client.api.v1.login.precheck.post>[1]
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
  const mutationDefaults = getPostApiV1LoginPrecheckMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1CompanyGatewaysCompanyGatewayCloneMutationKey() {
  return ['api', '/api/v1/company_gateways/{company_gateway}/clone', 'POST'] as const
}

export function getPostApiV1CompanyGatewaysCompanyGatewayCloneMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.company_gateways>['clone']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company_gateways>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.company_gateways>['clone']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.company_gateways>['clone']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.company_gateways>['clone']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CompanyGatewaysCompanyGatewayCloneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .company_gateways(toValue(params))
        .clone.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1CompanyGatewaysCompanyGatewayClone<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.company_gateways>['clone']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company_gateways>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.company_gateways>['clone']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.company_gateways>['clone']['post']>[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.company_gateways>['clone']['post']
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
  const mutationDefaults = getPostApiV1CompanyGatewaysCompanyGatewayCloneMutationOptions<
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

export function getPostApiV1WebhooksWebhookRetryMutationKey() {
  return ['api', '/api/v1/webhooks/{webhook}/retry', 'POST'] as const
}

export function getPostApiV1WebhooksWebhookRetryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.webhooks>['retry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.webhooks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.webhooks>['retry']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.webhooks>['retry']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.webhooks>['retry']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1WebhooksWebhookRetryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .webhooks(toValue(params))
        .retry.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1WebhooksWebhookRetry<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.webhooks>['retry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.webhooks>['retry']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.webhooks>['retry']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.webhooks>['retry']['post']>[1]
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
  const mutationDefaults = getPostApiV1WebhooksWebhookRetryMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1FiltersEntityMutationKey() {
  return ['api', '/api/v1/filters/{entity}', 'POST'] as const
}

export function getPostApiV1FiltersEntityMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.filters>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.filters>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.filters>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.filters>['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.filters>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1FiltersEntityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.filters(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1FiltersEntity<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.filters>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.filters>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.filters>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.filters>['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.filters>['post']>[1]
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
  const mutationDefaults = getPostApiV1FiltersEntityMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1LivePreviewMutationKey() {
  return ['api', '/api/v1/live_preview', 'POST'] as const
}

export function getPostApiV1LivePreviewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.live_preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.live_preview.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.live_preview.post>[0]
      options: Parameters<typeof client.api.v1.live_preview.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LivePreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.live_preview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LivePreview<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.live_preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.live_preview.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.live_preview.post>[0]
            options: Parameters<typeof client.api.v1.live_preview.post>[1]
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
  const mutationDefaults = getPostApiV1LivePreviewMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1CompaniesCompanyLogoQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.companies>[0]>,
) {
  return ['api', '/api/v1/companies/{company}/logo', toValue(params)] as const
}

export function getApiV1CompaniesCompanyLogoQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.companies>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.companies>['logo']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1CompaniesCompanyLogoQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .companies(toValue(params))
        .logo.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CompaniesCompanyLogo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['logo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['logo']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.companies>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['logo']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['logo']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CompaniesCompanyLogoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.companies>['logo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1CompaniesCompanyLogoQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .companies(toValue(params))
          .logo.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1DocumentsDocumentDownloadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.documents>[0]>,
) {
  return ['api', '/api/v1/documents/{document}/download', toValue(params)] as const
}

export function getApiV1DocumentsDocumentDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.documents>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.documents>['download']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1DocumentsDocumentDownloadQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .documents(toValue(params))
        .download.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1DocumentsDocumentDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['download']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.documents>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['download']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1DocumentsDocumentDownloadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.documents>['download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1DocumentsDocumentDownloadQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .documents(toValue(params))
          .download.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1CompanyUsersUserMutationKey() {
  return ['api', '/api/v1/company_users/{user}', 'PUT'] as const
}

export function getPutApiV1CompanyUsersUserMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company_users>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company_users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.company_users>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.company_users>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.company_users>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1CompanyUsersUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.company_users(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1CompanyUsersUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company_users>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company_users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.company_users>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.company_users>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.company_users>['put']>[1]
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
  const mutationDefaults = getPutApiV1CompanyUsersUserMutationOptions<TError, TOnMutateResult>(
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

export function getPutApiV1CompanyUsersUserFlutterSettingsMutationKey() {
  return ['api', '/api/v1/company_users/{user}/flutter_settings', 'PUT'] as const
}

export function getPutApiV1CompanyUsersUserFlutterSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.company_users>['flutter_settings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company_users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.company_users>['flutter_settings']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.company_users>['flutter_settings']['put']>[0]
      options: Parameters<
        ReturnType<typeof client.api.v1.company_users>['flutter_settings']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1CompanyUsersUserFlutterSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .company_users(toValue(params))
        .flutter_settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1CompanyUsersUserFlutterSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.company_users>['flutter_settings']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.company_users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.company_users>['flutter_settings']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.company_users>['flutter_settings']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.company_users>['flutter_settings']['put']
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
  const mutationDefaults = getPutApiV1CompanyUsersUserFlutterSettingsMutationOptions<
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

export function getApiV1CreditsQueryKey(options: Parameters<typeof client.api.v1.credits.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/credits', keyArgs] as const
}

export function getApiV1CreditsQueryOptions(
  options: Parameters<typeof client.api.v1.credits.get>[0],
) {
  return {
    queryKey: getApiV1CreditsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.credits.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Credits<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.credits.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.credits.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.credits.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.credits.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1CreditsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.credits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1CreditsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.credits.get({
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

export function getPostApiV1CreditsMutationKey() {
  return ['api', '/api/v1/credits', 'POST'] as const
}

export function getPostApiV1CreditsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.credits.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.credits.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.credits.post>[0]
      options: Parameters<typeof client.api.v1.credits.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CreditsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.credits.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Credits<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.credits.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.credits.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.credits.post>[0]
            options: Parameters<typeof client.api.v1.credits.post>[1]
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
  const mutationDefaults = getPostApiV1CreditsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1CreditsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.credits>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.credits>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/credits/{id}', toValue(params), keyArgs] as const
}

export function getApiV1CreditsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.credits>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.credits>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1CreditsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .credits(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CreditsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.credits>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.credits>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.credits>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.credits>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.credits>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CreditsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.credits>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1CreditsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .credits(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1CreditsIdMutationKey() {
  return ['api', '/api/v1/credits/{id}', 'PUT'] as const
}

export function getPutApiV1CreditsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.credits>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.credits>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.credits>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.credits>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.credits>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1CreditsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.credits(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1CreditsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.credits>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.credits>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.credits>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.credits>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.credits>['put']>[1]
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
  const mutationDefaults = getPutApiV1CreditsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1CreditsIdMutationKey() {
  return ['api', '/api/v1/credits/{id}', 'DELETE'] as const
}

export function getDeleteApiV1CreditsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.credits>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.credits>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.credits>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.credits>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.credits>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1CreditsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.credits(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1CreditsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.credits>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.credits>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.credits>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.credits>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.credits>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1CreditsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1CreditsIdEditQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.credits>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.credits>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/credits/{id}/edit', toValue(params), keyArgs] as const
}

export function getApiV1CreditsIdEditQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.credits>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.credits>['edit']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1CreditsIdEditQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .credits(toValue(params))
        .edit.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CreditsIdEdit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.credits>['edit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.credits>['edit']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.credits>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.credits>['edit']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.credits>['edit']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CreditsIdEditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.credits>['edit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1CreditsIdEditQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .credits(toValue(params))
          .edit.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1CreditsCreateQueryKey(
  options: Parameters<typeof client.api.v1.credits.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/credits/create', keyArgs] as const
}

export function getApiV1CreditsCreateQueryOptions(
  options: Parameters<typeof client.api.v1.credits.create.get>[0],
) {
  return {
    queryKey: getApiV1CreditsCreateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.credits.create.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CreditsCreate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.credits.create.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.credits.create.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.credits.create.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.credits.create.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CreditsCreateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.credits.create.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1CreditsCreateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.credits.create.get({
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

export function getPostApiV1CreditsBulkMutationKey() {
  return ['api', '/api/v1/credits/bulk', 'POST'] as const
}

export function getPostApiV1CreditsBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.credits.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.credits.bulk.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.credits.bulk.post>[0]
      options: Parameters<typeof client.api.v1.credits.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CreditsBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.credits.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1CreditsBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.credits.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.credits.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.credits.bulk.post>[0]
            options: Parameters<typeof client.api.v1.credits.bulk.post>[1]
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
  const mutationDefaults = getPostApiV1CreditsBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1CreditInvitationKeyDownloadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.credit>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.credit>['download']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/credit/{invitation_key}/download', toValue(params), keyArgs] as const
}

export function getApiV1CreditInvitationKeyDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.credit>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.credit>['download']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1CreditInvitationKeyDownloadQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .credit(toValue(params))
        .download.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CreditInvitationKeyDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.credit>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.credit>['download']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.credit>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.credit>['download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.credit>['download']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CreditInvitationKeyDownloadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.credit>['download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1CreditInvitationKeyDownloadQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .credit(toValue(params))
          .download.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1CreditsIdUploadMutationKey() {
  return ['api', '/api/v1/credits/{id}/upload', 'POST'] as const
}

export function getPostApiV1CreditsIdUploadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.credits>['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.credits>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.credits>['upload']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.credits>['upload']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.credits>['upload']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CreditsIdUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .credits(toValue(params))
        .upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1CreditsIdUpload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.credits>['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.credits>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.credits>['upload']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.credits>['upload']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.credits>['upload']['post']>[1]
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
  const mutationDefaults = getPostApiV1CreditsIdUploadMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1CreditsCreditActionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.credits>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.credits>>[0]>,
) {
  return ['api', '/api/v1/credits/{credit}/{action}', toValue(params), toValue(params2)] as const
}

export function getApiV1CreditsCreditActionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.credits>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.credits>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.api.v1.credits>>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1CreditsCreditActionQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .credits(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CreditsCreditAction<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.credits>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.credits>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.credits>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.credits>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.credits>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.credits>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CreditsCreditActionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.api.v1.credits>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1CreditsCreditActionQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .credits(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1DocumentsDocumentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.documents>[0]>,
) {
  return ['api', '/api/v1/documents/{document}', toValue(params)] as const
}

export function getApiV1DocumentsDocumentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.documents>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.documents>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1DocumentsDocumentQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .documents(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1DocumentsDocument<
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
  options: {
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
          ReturnType<typeof getApiV1DocumentsDocumentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.documents>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1DocumentsDocumentQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .documents(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1DocumentsDocumentMutationKey() {
  return ['api', '/api/v1/documents/{document}', 'PUT'] as const
}

export function getPutApiV1DocumentsDocumentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.documents>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.documents>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.documents>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1DocumentsDocumentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.documents(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1DocumentsDocument<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.documents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.documents>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.documents>['put']>[1]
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
  const mutationDefaults = getPutApiV1DocumentsDocumentMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV1DocumentsDocumentMutationKey() {
  return ['api', '/api/v1/documents/{document}', 'DELETE'] as const
}

export function getDeleteApiV1DocumentsDocumentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.documents>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.documents>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.documents>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1DocumentsDocumentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.documents(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1DocumentsDocument<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.documents>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.documents>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.documents>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1DocumentsDocumentMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1DocumentsDocumentEditQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.documents>[0]>,
) {
  return ['api', '/api/v1/documents/{document}/edit', toValue(params)] as const
}

export function getApiV1DocumentsDocumentEditQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.documents>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.documents>['edit']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1DocumentsDocumentEditQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .documents(toValue(params))
        .edit.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1DocumentsDocumentEdit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['edit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['edit']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.documents>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['edit']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['edit']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1DocumentsDocumentEditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.documents>['edit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1DocumentsDocumentEditQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .documents(toValue(params))
          .edit.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1DocumentsBulkMutationKey() {
  return ['api', '/api/v1/documents/bulk', 'POST'] as const
}

export function getPostApiV1DocumentsBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.documents.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.documents.bulk.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.documents.bulk.post>[0]
      options: Parameters<typeof client.api.v1.documents.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DocumentsBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.documents.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1DocumentsBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.documents.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.documents.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.documents.bulk.post>[0]
            options: Parameters<typeof client.api.v1.documents.bulk.post>[1]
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
  const mutationDefaults = getPostApiV1DocumentsBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1TagsQueryKey(options: Parameters<typeof client.api.v1.tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tags', keyArgs] as const
}

export function getApiV1TagsQueryOptions(options: Parameters<typeof client.api.v1.tags.get>[0]) {
  return {
    queryKey: getApiV1TagsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.tags.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Tags<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tags.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.tags.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.tags.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1TagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1TagsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.tags.get({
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

export function getPostApiV1TagsMutationKey() {
  return ['api', '/api/v1/tags', 'POST'] as const
}

export function getPostApiV1TagsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.tags.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.tags.post>[0]
      options: Parameters<typeof client.api.v1.tags.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Tags<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.tags.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.tags.post>[0]
            options: Parameters<typeof client.api.v1.tags.post>[1]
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
  const mutationDefaults = getPostApiV1TagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1TagsCreateQueryKey() {
  return ['api', '/api/v1/tags/create'] as const
}

export function getApiV1TagsCreateQueryOptions(
  options: Parameters<typeof client.api.v1.tags.create.get>[0],
) {
  return {
    queryKey: getApiV1TagsCreateQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.tags.create.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TagsCreate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.tags.create.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tags.create.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.tags.create.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.tags.create.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TagsCreateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.tags.create.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1TagsCreateQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.tags.create.get({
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

export function getApiV1TagsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tags>[0]>,
) {
  return ['api', '/api/v1/tags/{id}', toValue(params)] as const
}

export function getApiV1TagsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tags>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.tags>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1TagsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .tags(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TagsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tags>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tags>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tags>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TagsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1TagsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .tags(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1TagsIdMutationKey() {
  return ['api', '/api/v1/tags/{id}', 'PUT'] as const
}

export function getPutApiV1TagsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tags>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tags>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.tags>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.tags>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.tags>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1TagsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.tags(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1TagsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tags>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tags>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.tags>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.tags>['put']>[1]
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
  const mutationDefaults = getPutApiV1TagsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1TagsIdMutationKey() {
  return ['api', '/api/v1/tags/{id}', 'DELETE'] as const
}

export function getDeleteApiV1TagsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tags>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tags>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.tags>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.tags>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.tags>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1TagsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.tags(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1TagsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tags>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tags>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.tags>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.tags>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1TagsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1TagsIdEditQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tags>[0]>,
) {
  return ['api', '/api/v1/tags/{id}/edit', toValue(params)] as const
}

export function getApiV1TagsIdEditQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tags>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.tags>['edit']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1TagsIdEditQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .tags(toValue(params))
        .edit.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TagsIdEdit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tags>['edit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tags>['edit']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tags>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tags>['edit']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tags>['edit']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TagsIdEditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.tags>['edit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1TagsIdEditQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .tags(toValue(params))
          .edit.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1TagsBulkMutationKey() {
  return ['api', '/api/v1/tags/bulk', 'POST'] as const
}

export function getPostApiV1TagsBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tags.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.tags.bulk.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.tags.bulk.post>[0]
      options: Parameters<typeof client.api.v1.tags.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TagsBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.tags.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1TagsBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tags.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.tags.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.tags.bulk.post>[0]
            options: Parameters<typeof client.api.v1.tags.bulk.post>[1]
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
  const mutationDefaults = getPostApiV1TagsBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1LocationsQueryKey(
  options: Parameters<typeof client.api.v1.locations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/locations', keyArgs] as const
}

export function getApiV1LocationsQueryOptions(
  options: Parameters<typeof client.api.v1.locations.get>[0],
) {
  return {
    queryKey: getApiV1LocationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.locations.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Locations<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.locations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.locations.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.locations.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.locations.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1LocationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.locations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1LocationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.locations.get({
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

export function getPostApiV1LocationsMutationKey() {
  return ['api', '/api/v1/locations', 'POST'] as const
}

export function getPostApiV1LocationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.locations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.locations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.locations.post>[0]
      options: Parameters<typeof client.api.v1.locations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.locations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Locations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.locations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.locations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.locations.post>[0]
            options: Parameters<typeof client.api.v1.locations.post>[1]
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
  const mutationDefaults = getPostApiV1LocationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1LocationsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.locations>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.locations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/locations/{id}', toValue(params), keyArgs] as const
}

export function getApiV1LocationsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.locations>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.locations>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1LocationsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .locations(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1LocationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.locations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.locations>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.locations>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.locations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.locations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1LocationsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.locations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1LocationsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .locations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1LocationsIdMutationKey() {
  return ['api', '/api/v1/locations/{id}', 'PUT'] as const
}

export function getPutApiV1LocationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.locations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.locations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.locations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.locations>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.locations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1LocationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.locations(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1LocationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.locations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.locations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.locations>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.locations>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.locations>['put']>[1]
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
  const mutationDefaults = getPutApiV1LocationsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1LocationsIdMutationKey() {
  return ['api', '/api/v1/locations/{id}', 'DELETE'] as const
}

export function getDeleteApiV1LocationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.locations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.locations>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.locations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.locations>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.locations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1LocationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.locations(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1LocationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.locations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.locations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.locations>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.locations>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.locations>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1LocationsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1LocationsIdEditQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.locations>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.locations>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/locations/{id}/edit', toValue(params), keyArgs] as const
}

export function getApiV1LocationsIdEditQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.locations>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.locations>['edit']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1LocationsIdEditQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .locations(toValue(params))
        .edit.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1LocationsIdEdit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.locations>['edit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.locations>['edit']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.locations>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.locations>['edit']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.locations>['edit']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1LocationsIdEditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.locations>['edit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1LocationsIdEditQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .locations(toValue(params))
          .edit.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1LocationsCreateQueryKey(
  options: Parameters<typeof client.api.v1.locations.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/locations/create', keyArgs] as const
}

export function getApiV1LocationsCreateQueryOptions(
  options: Parameters<typeof client.api.v1.locations.create.get>[0],
) {
  return {
    queryKey: getApiV1LocationsCreateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.locations.create.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1LocationsCreate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.locations.create.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.locations.create.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.locations.create.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.locations.create.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1LocationsCreateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.locations.create.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1LocationsCreateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.locations.create.get({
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

export function getPostApiV1LocationsBulkMutationKey() {
  return ['api', '/api/v1/locations/bulk', 'POST'] as const
}

export function getPostApiV1LocationsBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.locations.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.locations.bulk.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.locations.bulk.post>[0]
      options: Parameters<typeof client.api.v1.locations.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LocationsBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.locations.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LocationsBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.locations.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.locations.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.locations.bulk.post>[0]
            options: Parameters<typeof client.api.v1.locations.bulk.post>[1]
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
  const mutationDefaults = getPostApiV1LocationsBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1RecurringInvoicesQueryKey(
  options: Parameters<typeof client.api.v1.recurring_invoices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/recurring_invoices', keyArgs] as const
}

export function getApiV1RecurringInvoicesQueryOptions(
  options: Parameters<typeof client.api.v1.recurring_invoices.get>[0],
) {
  return {
    queryKey: getApiV1RecurringInvoicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.recurring_invoices.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1RecurringInvoices<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.recurring_invoices.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.recurring_invoices.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.recurring_invoices.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.recurring_invoices.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1RecurringInvoicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.recurring_invoices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1RecurringInvoicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.recurring_invoices.get({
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

export function getPostApiV1RecurringInvoicesMutationKey() {
  return ['api', '/api/v1/recurring_invoices', 'POST'] as const
}

export function getPostApiV1RecurringInvoicesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.recurring_invoices.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.recurring_invoices.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.recurring_invoices.post>[0]
      options: Parameters<typeof client.api.v1.recurring_invoices.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RecurringInvoicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.recurring_invoices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RecurringInvoices<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.recurring_invoices.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.recurring_invoices.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.recurring_invoices.post>[0]
            options: Parameters<typeof client.api.v1.recurring_invoices.post>[1]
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
  const mutationDefaults = getPostApiV1RecurringInvoicesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1RecurringInvoicesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.recurring_invoices>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.recurring_invoices>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/recurring_invoices/{id}', toValue(params), keyArgs] as const
}

export function getApiV1RecurringInvoicesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.recurring_invoices>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.recurring_invoices>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1RecurringInvoicesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .recurring_invoices(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1RecurringInvoicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_invoices>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.recurring_invoices>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_invoices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_invoices>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1RecurringInvoicesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.recurring_invoices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1RecurringInvoicesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .recurring_invoices(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1RecurringInvoicesIdMutationKey() {
  return ['api', '/api/v1/recurring_invoices/{id}', 'PUT'] as const
}

export function getPutApiV1RecurringInvoicesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_invoices>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.recurring_invoices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_invoices>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.recurring_invoices>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.recurring_invoices>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1RecurringInvoicesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .recurring_invoices(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1RecurringInvoicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_invoices>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.recurring_invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_invoices>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.recurring_invoices>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.recurring_invoices>['put']>[1]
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
  const mutationDefaults = getPutApiV1RecurringInvoicesIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV1RecurringInvoicesIdMutationKey() {
  return ['api', '/api/v1/recurring_invoices/{id}', 'DELETE'] as const
}

export function getDeleteApiV1RecurringInvoicesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_invoices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.recurring_invoices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_invoices>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.recurring_invoices>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.recurring_invoices>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1RecurringInvoicesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .recurring_invoices(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1RecurringInvoicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_invoices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.recurring_invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_invoices>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.recurring_invoices>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.recurring_invoices>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1RecurringInvoicesIdMutationOptions<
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

export function getApiV1RecurringInvoicesIdEditQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.recurring_invoices>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.recurring_invoices>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/recurring_invoices/{id}/edit', toValue(params), keyArgs] as const
}

export function getApiV1RecurringInvoicesIdEditQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.recurring_invoices>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.recurring_invoices>['edit']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1RecurringInvoicesIdEditQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .recurring_invoices(toValue(params))
        .edit.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1RecurringInvoicesIdEdit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_invoices>['edit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.recurring_invoices>['edit']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.recurring_invoices>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_invoices>['edit']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_invoices>['edit']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1RecurringInvoicesIdEditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.recurring_invoices>['edit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1RecurringInvoicesIdEditQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .recurring_invoices(toValue(params))
          .edit.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1RecurringInvoicesCreateQueryKey(
  options: Parameters<typeof client.api.v1.recurring_invoices.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/recurring_invoices/create', keyArgs] as const
}

export function getApiV1RecurringInvoicesCreateQueryOptions(
  options: Parameters<typeof client.api.v1.recurring_invoices.create.get>[0],
) {
  return {
    queryKey: getApiV1RecurringInvoicesCreateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.recurring_invoices.create.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1RecurringInvoicesCreate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.recurring_invoices.create.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.recurring_invoices.create.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.recurring_invoices.create.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.recurring_invoices.create.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1RecurringInvoicesCreateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.recurring_invoices.create.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1RecurringInvoicesCreateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.recurring_invoices.create.get({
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

export function getPostApiV1RecurringInvoicesBulkMutationKey() {
  return ['api', '/api/v1/recurring_invoices/bulk', 'POST'] as const
}

export function getPostApiV1RecurringInvoicesBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.recurring_invoices.bulk.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.recurring_invoices.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.recurring_invoices.bulk.post>[0]
      options: Parameters<typeof client.api.v1.recurring_invoices.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RecurringInvoicesBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.recurring_invoices.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RecurringInvoicesBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.recurring_invoices.bulk.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.recurring_invoices.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.recurring_invoices.bulk.post>[0]
            options: Parameters<typeof client.api.v1.recurring_invoices.bulk.post>[1]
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
  const mutationDefaults = getPostApiV1RecurringInvoicesBulkMutationOptions<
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

export function getPostApiV1RecurringInvoicesIdUploadMutationKey() {
  return ['api', '/api/v1/recurring_invoices/{id}/upload', 'POST'] as const
}

export function getPostApiV1RecurringInvoicesIdUploadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.recurring_invoices>['upload']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.recurring_invoices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_invoices>['upload']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.recurring_invoices>['upload']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.recurring_invoices>['upload']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RecurringInvoicesIdUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .recurring_invoices(toValue(params))
        .upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1RecurringInvoicesIdUpload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.recurring_invoices>['upload']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.recurring_invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.recurring_invoices>['upload']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.recurring_invoices>['upload']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.recurring_invoices>['upload']['post']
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
  const mutationDefaults = getPostApiV1RecurringInvoicesIdUploadMutationOptions<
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

export function getApiV1TasksQueryKey(options: Parameters<typeof client.api.v1.tasks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tasks', keyArgs] as const
}

export function getApiV1TasksQueryOptions(options: Parameters<typeof client.api.v1.tasks.get>[0]) {
  return {
    queryKey: getApiV1TasksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.tasks.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Tasks<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tasks.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.tasks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.tasks.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1TasksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1TasksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.tasks.get({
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

export function getPostApiV1TasksMutationKey() {
  return ['api', '/api/v1/tasks', 'POST'] as const
}

export function getPostApiV1TasksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tasks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.tasks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.tasks.post>[0]
      options: Parameters<typeof client.api.v1.tasks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.tasks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Tasks<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tasks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.tasks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.tasks.post>[0]
            options: Parameters<typeof client.api.v1.tasks.post>[1]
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
  const mutationDefaults = getPostApiV1TasksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1TasksIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tasks>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.tasks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tasks/{id}', toValue(params), keyArgs] as const
}

export function getApiV1TasksIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tasks>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.tasks>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1TasksIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .tasks(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TasksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tasks>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tasks>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tasks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tasks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TasksIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1TasksIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .tasks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1TasksIdMutationKey() {
  return ['api', '/api/v1/tasks/{id}', 'PUT'] as const
}

export function getPutApiV1TasksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tasks>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tasks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.tasks>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.tasks>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.tasks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1TasksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.tasks(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1TasksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tasks>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tasks>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.tasks>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.tasks>['put']>[1]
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
  const mutationDefaults = getPutApiV1TasksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1TasksIdMutationKey() {
  return ['api', '/api/v1/tasks/{id}', 'DELETE'] as const
}

export function getDeleteApiV1TasksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tasks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tasks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.tasks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.tasks>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.tasks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1TasksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.tasks(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1TasksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tasks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tasks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.tasks>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.tasks>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1TasksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1TasksIdEditQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tasks>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.tasks>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tasks/{id}/edit', toValue(params), keyArgs] as const
}

export function getApiV1TasksIdEditQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tasks>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.tasks>['edit']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1TasksIdEditQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .tasks(toValue(params))
        .edit.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TasksIdEdit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tasks>['edit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tasks>['edit']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tasks>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tasks>['edit']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tasks>['edit']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TasksIdEditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.tasks>['edit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1TasksIdEditQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .tasks(toValue(params))
          .edit.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1TasksCreateQueryKey(
  options: Parameters<typeof client.api.v1.tasks.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tasks/create', keyArgs] as const
}

export function getApiV1TasksCreateQueryOptions(
  options: Parameters<typeof client.api.v1.tasks.create.get>[0],
) {
  return {
    queryKey: getApiV1TasksCreateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.tasks.create.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1TasksCreate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.tasks.create.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tasks.create.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.tasks.create.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.tasks.create.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1TasksCreateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.tasks.create.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1TasksCreateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.tasks.create.get({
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

export function getPostApiV1TasksBulkMutationKey() {
  return ['api', '/api/v1/tasks/bulk', 'POST'] as const
}

export function getPostApiV1TasksBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tasks.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.tasks.bulk.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.tasks.bulk.post>[0]
      options: Parameters<typeof client.api.v1.tasks.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TasksBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.tasks.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1TasksBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tasks.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.tasks.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.tasks.bulk.post>[0]
            options: Parameters<typeof client.api.v1.tasks.bulk.post>[1]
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
  const mutationDefaults = getPostApiV1TasksBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1TasksIdUploadMutationKey() {
  return ['api', '/api/v1/tasks/{id}/upload', 'POST'] as const
}

export function getPostApiV1TasksIdUploadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tasks>['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tasks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.tasks>['upload']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.tasks>['upload']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.tasks>['upload']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TasksIdUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.tasks(toValue(params)).upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1TasksIdUpload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tasks>['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tasks>['upload']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.tasks>['upload']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.tasks>['upload']['post']>[1]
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
  const mutationDefaults = getPostApiV1TasksIdUploadMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1TasksSortMutationKey() {
  return ['api', '/api/v1/tasks/sort', 'POST'] as const
}

export function getPostApiV1TasksSortMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tasks.sort.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.tasks.sort.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.tasks.sort.post>[0]
      options: Parameters<typeof client.api.v1.tasks.sort.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TasksSortMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.tasks.sort.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1TasksSort<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tasks.sort.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.tasks.sort.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.tasks.sort.post>[0]
            options: Parameters<typeof client.api.v1.tasks.sort.post>[1]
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
  const mutationDefaults = getPostApiV1TasksSortMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1DesignsSetDefaultMutationKey() {
  return ['api', '/api/v1/designs/set/default', 'POST'] as const
}

export function getPostApiV1DesignsSetDefaultMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.designs.set.default.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.designs.set.default.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.designs.set.default.post>[0]
      options: Parameters<typeof client.api.v1.designs.set.default.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DesignsSetDefaultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.designs.set.default.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1DesignsSetDefault<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.designs.set.default.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.designs.set.default.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.designs.set.default.post>[0]
            options: Parameters<typeof client.api.v1.designs.set.default.post>[1]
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
  const mutationDefaults = getPostApiV1DesignsSetDefaultMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1QuotesQueryKey(options: Parameters<typeof client.api.v1.quotes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/quotes', keyArgs] as const
}

export function getApiV1QuotesQueryOptions(
  options: Parameters<typeof client.api.v1.quotes.get>[0],
) {
  return {
    queryKey: getApiV1QuotesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.quotes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Quotes<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.quotes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.quotes.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.quotes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.quotes.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1QuotesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.quotes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1QuotesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.quotes.get({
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

export function getPostApiV1QuotesMutationKey() {
  return ['api', '/api/v1/quotes', 'POST'] as const
}

export function getPostApiV1QuotesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.quotes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.quotes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.quotes.post>[0]
      options: Parameters<typeof client.api.v1.quotes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1QuotesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.quotes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Quotes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.quotes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.quotes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.quotes.post>[0]
            options: Parameters<typeof client.api.v1.quotes.post>[1]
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
  const mutationDefaults = getPostApiV1QuotesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1QuotesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.quotes>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.quotes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/quotes/{id}', toValue(params), keyArgs] as const
}

export function getApiV1QuotesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.quotes>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.quotes>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1QuotesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .quotes(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1QuotesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.quotes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.quotes>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.quotes>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.quotes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.quotes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1QuotesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.quotes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1QuotesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .quotes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1QuotesIdMutationKey() {
  return ['api', '/api/v1/quotes/{id}', 'PUT'] as const
}

export function getPutApiV1QuotesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.quotes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.quotes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.quotes>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.quotes>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.quotes>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1QuotesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.quotes(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1QuotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.quotes>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.quotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.quotes>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.quotes>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.quotes>['put']>[1]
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
  const mutationDefaults = getPutApiV1QuotesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1QuotesIdMutationKey() {
  return ['api', '/api/v1/quotes/{id}', 'DELETE'] as const
}

export function getDeleteApiV1QuotesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.quotes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.quotes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.quotes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.quotes>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.quotes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1QuotesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.quotes(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1QuotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.quotes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.quotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.quotes>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.quotes>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.quotes>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1QuotesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1QuotesIdEditQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.quotes>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.quotes>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/quotes/{id}/edit', toValue(params), keyArgs] as const
}

export function getApiV1QuotesIdEditQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.quotes>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.quotes>['edit']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1QuotesIdEditQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .quotes(toValue(params))
        .edit.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1QuotesIdEdit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.quotes>['edit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.quotes>['edit']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.quotes>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.quotes>['edit']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.quotes>['edit']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1QuotesIdEditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.quotes>['edit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1QuotesIdEditQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .quotes(toValue(params))
          .edit.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1QuotesCreateQueryKey(
  options: Parameters<typeof client.api.v1.quotes.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/quotes/create', keyArgs] as const
}

export function getApiV1QuotesCreateQueryOptions(
  options: Parameters<typeof client.api.v1.quotes.create.get>[0],
) {
  return {
    queryKey: getApiV1QuotesCreateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.quotes.create.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1QuotesCreate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.quotes.create.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.quotes.create.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.quotes.create.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.quotes.create.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1QuotesCreateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.quotes.create.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1QuotesCreateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.quotes.create.get({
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

export function getPostApiV1QuotesBulkMutationKey() {
  return ['api', '/api/v1/quotes/bulk', 'POST'] as const
}

export function getPostApiV1QuotesBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.quotes.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.quotes.bulk.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.quotes.bulk.post>[0]
      options: Parameters<typeof client.api.v1.quotes.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1QuotesBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.quotes.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1QuotesBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.quotes.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.quotes.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.quotes.bulk.post>[0]
            options: Parameters<typeof client.api.v1.quotes.bulk.post>[1]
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
  const mutationDefaults = getPostApiV1QuotesBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1QuotesIdActionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.quotes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.quotes>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.api.v1.quotes>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/quotes/{id}/{action}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV1QuotesIdActionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.quotes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.quotes>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.api.v1.quotes>>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1QuotesIdActionQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .quotes(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1QuotesIdAction<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.quotes>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.quotes>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.quotes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.quotes>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.quotes>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.quotes>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1QuotesIdActionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.api.v1.quotes>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1QuotesIdActionQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .quotes(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1QuoteInvitationKeyDownloadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.quote>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.quote>['download']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/quote/{invitation_key}/download', toValue(params), keyArgs] as const
}

export function getApiV1QuoteInvitationKeyDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.quote>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.quote>['download']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1QuoteInvitationKeyDownloadQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .quote(toValue(params))
        .download.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1QuoteInvitationKeyDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.quote>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.quote>['download']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.quote>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.quote>['download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.quote>['download']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1QuoteInvitationKeyDownloadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.quote>['download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1QuoteInvitationKeyDownloadQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .quote(toValue(params))
          .download.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1QuotesIdUploadMutationKey() {
  return ['api', '/api/v1/quotes/{id}/upload', 'POST'] as const
}

export function getPostApiV1QuotesIdUploadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.quotes>['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.quotes>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.quotes>['upload']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.quotes>['upload']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.quotes>['upload']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1QuotesIdUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.quotes(toValue(params)).upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1QuotesIdUpload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.quotes>['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.quotes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.quotes>['upload']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.quotes>['upload']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.quotes>['upload']['post']>[1]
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
  const mutationDefaults = getPostApiV1QuotesIdUploadMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1InvoicesQueryKey(
  options: Parameters<typeof client.api.v1.invoices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/invoices', keyArgs] as const
}

export function getApiV1InvoicesQueryOptions(
  options: Parameters<typeof client.api.v1.invoices.get>[0],
) {
  return {
    queryKey: getApiV1InvoicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.invoices.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Invoices<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.invoices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.invoices.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.invoices.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.invoices.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1InvoicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.invoices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1InvoicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.invoices.get({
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

export function getPostApiV1InvoicesMutationKey() {
  return ['api', '/api/v1/invoices', 'POST'] as const
}

export function getPostApiV1InvoicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.invoices.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.invoices.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.invoices.post>[0]
      options: Parameters<typeof client.api.v1.invoices.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1InvoicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.invoices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Invoices<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.invoices.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.invoices.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.invoices.post>[0]
            options: Parameters<typeof client.api.v1.invoices.post>[1]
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
  const mutationDefaults = getPostApiV1InvoicesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1InvoicesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.invoices>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.invoices>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/invoices/{id}', toValue(params), keyArgs] as const
}

export function getApiV1InvoicesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.invoices>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.invoices>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1InvoicesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .invoices(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1InvoicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.invoices>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1InvoicesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.invoices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1InvoicesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .invoices(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1InvoicesIdMutationKey() {
  return ['api', '/api/v1/invoices/{id}', 'PUT'] as const
}

export function getPutApiV1InvoicesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.invoices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.invoices>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.invoices>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1InvoicesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.invoices(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1InvoicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.invoices>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.invoices>['put']>[1]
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
  const mutationDefaults = getPutApiV1InvoicesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1InvoicesIdMutationKey() {
  return ['api', '/api/v1/invoices/{id}', 'DELETE'] as const
}

export function getDeleteApiV1InvoicesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.invoices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.invoices>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.invoices>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1InvoicesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.invoices(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1InvoicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.invoices>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.invoices>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1InvoicesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1InvoicesIdEditQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.invoices>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.invoices>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/invoices/{id}/edit', toValue(params), keyArgs] as const
}

export function getApiV1InvoicesIdEditQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.invoices>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.invoices>['edit']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1InvoicesIdEditQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .invoices(toValue(params))
        .edit.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1InvoicesIdEdit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['edit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['edit']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.invoices>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['edit']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['edit']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1InvoicesIdEditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.invoices>['edit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1InvoicesIdEditQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .invoices(toValue(params))
          .edit.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1InvoicesCreateQueryKey() {
  return ['api', '/api/v1/invoices/create'] as const
}

export function getApiV1InvoicesCreateQueryOptions(
  options?: Parameters<typeof client.api.v1.invoices.create.get>[0],
) {
  return {
    queryKey: getApiV1InvoicesCreateQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.invoices.create.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1InvoicesCreate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.invoices.create.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.invoices.create.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.invoices.create.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.invoices.create.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1InvoicesCreateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.invoices.create.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1InvoicesCreateQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.invoices.create.get({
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

export function getPostApiV1InvoicesBulkMutationKey() {
  return ['api', '/api/v1/invoices/bulk', 'POST'] as const
}

export function getPostApiV1InvoicesBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.invoices.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.invoices.bulk.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.invoices.bulk.post>[0]
      options: Parameters<typeof client.api.v1.invoices.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1InvoicesBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.invoices.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1InvoicesBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.invoices.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.invoices.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.invoices.bulk.post>[0]
            options: Parameters<typeof client.api.v1.invoices.bulk.post>[1]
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
  const mutationDefaults = getPostApiV1InvoicesBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1InvoicesIdActionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.invoices>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.invoices>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.api.v1.invoices>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/invoices/{id}/{action}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV1InvoicesIdActionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.invoices>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.invoices>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.api.v1.invoices>>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1InvoicesIdActionQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .invoices(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1InvoicesIdAction<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.invoices>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.invoices>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.invoices>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.invoices>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.invoices>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.invoices>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1InvoicesIdActionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.api.v1.invoices>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1InvoicesIdActionQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .invoices(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1InvoiceInvitationKeyDownloadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.invoice>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.invoice>['download']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/invoice/{invitation_key}/download', toValue(params), keyArgs] as const
}

export function getApiV1InvoiceInvitationKeyDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.invoice>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.invoice>['download']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1InvoiceInvitationKeyDownloadQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .invoice(toValue(params))
        .download.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1InvoiceInvitationKeyDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.invoice>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.invoice>['download']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.invoice>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.invoice>['download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.invoice>['download']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1InvoiceInvitationKeyDownloadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.invoice>['download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1InvoiceInvitationKeyDownloadQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .invoice(toValue(params))
          .download.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1InvoicesIdDownloadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.invoices>[0]>,
) {
  return ['api', '/api/v1/invoices/{id}/download', toValue(params)] as const
}

export function getApiV1InvoicesIdDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.invoices>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.invoices>['download']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1InvoicesIdDownloadQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .invoices(toValue(params))
        .download.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1InvoicesIdDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['download']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.invoices>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['download']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1InvoicesIdDownloadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.invoices>['download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1InvoicesIdDownloadQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .invoices(toValue(params))
          .download.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1InvoicesIdDeliveryNoteQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.invoices>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.invoices>['delivery_note']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/invoices/{id}/delivery_note', toValue(params), keyArgs] as const
}

export function getApiV1InvoicesIdDeliveryNoteQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.invoices>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.invoices>['delivery_note']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1InvoicesIdDeliveryNoteQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .invoices(toValue(params))
        .delivery_note.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1InvoicesIdDeliveryNote<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['delivery_note']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['delivery_note']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.invoices>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['delivery_note']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['delivery_note']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1InvoicesIdDeliveryNoteQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.invoices>['delivery_note']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1InvoicesIdDeliveryNoteQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .invoices(toValue(params))
          .delivery_note.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1InvoicesIdUploadMutationKey() {
  return ['api', '/api/v1/invoices/{id}/upload', 'POST'] as const
}

export function getPostApiV1InvoicesIdUploadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.invoices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['upload']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.invoices>['upload']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.invoices>['upload']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1InvoicesIdUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .invoices(toValue(params))
        .upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1InvoicesIdUpload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['upload']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.invoices>['upload']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.invoices>['upload']['post']>[1]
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
  const mutationDefaults = getPostApiV1InvoicesIdUploadMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1InvoicesInvoicePaymentScheduleMutationKey() {
  return ['api', '/api/v1/invoices/{invoice}/payment_schedule', 'POST'] as const
}

export function getPostApiV1InvoicesInvoicePaymentScheduleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.invoices>['payment_schedule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.invoices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['payment_schedule']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.invoices>['payment_schedule']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.invoices>['payment_schedule']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1InvoicesInvoicePaymentScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .invoices(toValue(params))
        .payment_schedule.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1InvoicesInvoicePaymentSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.invoices>['payment_schedule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.invoices>['payment_schedule']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.invoices>['payment_schedule']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.invoices>['payment_schedule']['post']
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
  const mutationDefaults = getPostApiV1InvoicesInvoicePaymentScheduleMutationOptions<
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

export function getDeleteApiV1InvoicesInvoicePaymentScheduleMutationKey() {
  return ['api', '/api/v1/invoices/{invoice}/payment_schedule', 'DELETE'] as const
}

export function getDeleteApiV1InvoicesInvoicePaymentScheduleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.invoices>['payment_schedule']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.invoices>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['payment_schedule']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.invoices>['payment_schedule']['delete']>[0]
      options: Parameters<
        ReturnType<typeof client.api.v1.invoices>['payment_schedule']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1InvoicesInvoicePaymentScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .invoices(toValue(params))
        .payment_schedule.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1InvoicesInvoicePaymentSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.invoices>['payment_schedule']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.invoices>['payment_schedule']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.v1.invoices>['payment_schedule']['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.invoices>['payment_schedule']['delete']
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
  const mutationDefaults = getDeleteApiV1InvoicesInvoicePaymentScheduleMutationOptions<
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

export function getPostApiV1InvoicesUpdateRemindersMutationKey() {
  return ['api', '/api/v1/invoices/update_reminders', 'POST'] as const
}

export function getPostApiV1InvoicesUpdateRemindersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.invoices.update_reminders.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.invoices.update_reminders.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.invoices.update_reminders.post>[0]
      options: Parameters<typeof client.api.v1.invoices.update_reminders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1InvoicesUpdateRemindersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.invoices.update_reminders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1InvoicesUpdateReminders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.invoices.update_reminders.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.invoices.update_reminders.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.invoices.update_reminders.post>[0]
            options: Parameters<typeof client.api.v1.invoices.update_reminders.post>[1]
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
  const mutationDefaults = getPostApiV1InvoicesUpdateRemindersMutationOptions<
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

export function getApiV1ProjectsQueryKey(
  options: Parameters<typeof client.api.v1.projects.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/projects', keyArgs] as const
}

export function getApiV1ProjectsQueryOptions(
  options: Parameters<typeof client.api.v1.projects.get>[0],
) {
  return {
    queryKey: getApiV1ProjectsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.projects.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Projects<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.projects.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.projects.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.projects.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1ProjectsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ProjectsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.projects.get({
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

export function getPostApiV1ProjectsMutationKey() {
  return ['api', '/api/v1/projects', 'POST'] as const
}

export function getPostApiV1ProjectsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.projects.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.projects.post>[0]
      options: Parameters<typeof client.api.v1.projects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Projects<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.projects.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.projects.post>[0]
            options: Parameters<typeof client.api.v1.projects.post>[1]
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
  const mutationDefaults = getPostApiV1ProjectsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ProjectsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.projects>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.projects>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/projects/{id}', toValue(params), keyArgs] as const
}

export function getApiV1ProjectsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.projects>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.projects>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ProjectsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .projects(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ProjectsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.projects>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.projects>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.projects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.projects>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ProjectsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1ProjectsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .projects(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1ProjectsIdMutationKey() {
  return ['api', '/api/v1/projects/{id}', 'PUT'] as const
}

export function getPutApiV1ProjectsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.projects>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.projects>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.projects>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.projects>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ProjectsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.projects(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1ProjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.projects>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.projects>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.projects>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.projects>['put']>[1]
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
  const mutationDefaults = getPutApiV1ProjectsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1ProjectsIdMutationKey() {
  return ['api', '/api/v1/projects/{id}', 'DELETE'] as const
}

export function getDeleteApiV1ProjectsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.projects>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.projects>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.projects>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ProjectsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.projects(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1ProjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.projects>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.projects>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.projects>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1ProjectsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ProjectsIdEditQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.projects>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.projects>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/projects/{id}/edit', toValue(params), keyArgs] as const
}

export function getApiV1ProjectsIdEditQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.projects>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.projects>['edit']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ProjectsIdEditQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .projects(toValue(params))
        .edit.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ProjectsIdEdit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.projects>['edit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.projects>['edit']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.projects>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.projects>['edit']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.projects>['edit']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ProjectsIdEditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.projects>['edit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1ProjectsIdEditQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .projects(toValue(params))
          .edit.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1ProjectsCreateQueryKey(
  options: Parameters<typeof client.api.v1.projects.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/projects/create', keyArgs] as const
}

export function getApiV1ProjectsCreateQueryOptions(
  options: Parameters<typeof client.api.v1.projects.create.get>[0],
) {
  return {
    queryKey: getApiV1ProjectsCreateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.projects.create.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ProjectsCreate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.projects.create.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.projects.create.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.projects.create.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.projects.create.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ProjectsCreateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.projects.create.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ProjectsCreateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.projects.create.get({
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

export function getPostApiV1ProjectsBulkMutationKey() {
  return ['api', '/api/v1/projects/bulk', 'POST'] as const
}

export function getPostApiV1ProjectsBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.projects.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.projects.bulk.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.projects.bulk.post>[0]
      options: Parameters<typeof client.api.v1.projects.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ProjectsBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.projects.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ProjectsBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.projects.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.projects.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.projects.bulk.post>[0]
            options: Parameters<typeof client.api.v1.projects.bulk.post>[1]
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
  const mutationDefaults = getPostApiV1ProjectsBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ProjectsIdUploadMutationKey() {
  return ['api', '/api/v1/projects/{id}/upload', 'POST'] as const
}

export function getPostApiV1ProjectsIdUploadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.projects>['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.projects>['upload']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.projects>['upload']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.projects>['upload']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ProjectsIdUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .projects(toValue(params))
        .upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ProjectsIdUpload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.projects>['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.projects>['upload']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.projects>['upload']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.projects>['upload']['post']>[1]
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
  const mutationDefaults = getPostApiV1ProjectsIdUploadMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1VendorsQueryKey(options: Parameters<typeof client.api.v1.vendors.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/vendors', keyArgs] as const
}

export function getApiV1VendorsQueryOptions(
  options: Parameters<typeof client.api.v1.vendors.get>[0],
) {
  return {
    queryKey: getApiV1VendorsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.vendors.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Vendors<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.vendors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.vendors.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.vendors.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.vendors.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1VendorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.vendors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1VendorsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.vendors.get({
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

export function getPostApiV1VendorsMutationKey() {
  return ['api', '/api/v1/vendors', 'POST'] as const
}

export function getPostApiV1VendorsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.vendors.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.vendors.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.vendors.post>[0]
      options: Parameters<typeof client.api.v1.vendors.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VendorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.vendors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Vendors<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.vendors.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.vendors.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.vendors.post>[0]
            options: Parameters<typeof client.api.v1.vendors.post>[1]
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
  const mutationDefaults = getPostApiV1VendorsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1VendorsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.vendors>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.vendors>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/vendors/{id}', toValue(params), keyArgs] as const
}

export function getApiV1VendorsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.vendors>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.vendors>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1VendorsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .vendors(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1VendorsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.vendors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.vendors>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.vendors>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.vendors>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.vendors>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1VendorsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.vendors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1VendorsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .vendors(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1VendorsIdMutationKey() {
  return ['api', '/api/v1/vendors/{id}', 'PUT'] as const
}

export function getPutApiV1VendorsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.vendors>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.vendors>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.vendors>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.vendors>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.vendors>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1VendorsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.vendors(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1VendorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.vendors>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.vendors>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.vendors>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.vendors>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.vendors>['put']>[1]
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
  const mutationDefaults = getPutApiV1VendorsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1VendorsIdMutationKey() {
  return ['api', '/api/v1/vendors/{id}', 'DELETE'] as const
}

export function getDeleteApiV1VendorsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.vendors>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.vendors>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.vendors>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.vendors>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.vendors>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1VendorsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.vendors(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1VendorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.vendors>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.vendors>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.vendors>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.vendors>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.vendors>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1VendorsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1VendorsIdEditQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.vendors>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.vendors>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/vendors/{id}/edit', toValue(params), keyArgs] as const
}

export function getApiV1VendorsIdEditQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.vendors>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.vendors>['edit']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1VendorsIdEditQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .vendors(toValue(params))
        .edit.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1VendorsIdEdit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.vendors>['edit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.vendors>['edit']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.vendors>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.vendors>['edit']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.vendors>['edit']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1VendorsIdEditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.vendors>['edit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1VendorsIdEditQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .vendors(toValue(params))
          .edit.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1VendorsCreateQueryKey(
  options: Parameters<typeof client.api.v1.vendors.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/vendors/create', keyArgs] as const
}

export function getApiV1VendorsCreateQueryOptions(
  options: Parameters<typeof client.api.v1.vendors.create.get>[0],
) {
  return {
    queryKey: getApiV1VendorsCreateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.vendors.create.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1VendorsCreate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.vendors.create.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.vendors.create.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.vendors.create.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.vendors.create.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1VendorsCreateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.vendors.create.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1VendorsCreateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.vendors.create.get({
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

export function getPostApiV1VendorsBulkMutationKey() {
  return ['api', '/api/v1/vendors/bulk', 'POST'] as const
}

export function getPostApiV1VendorsBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.vendors.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.vendors.bulk.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.vendors.bulk.post>[0]
      options: Parameters<typeof client.api.v1.vendors.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VendorsBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.vendors.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VendorsBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.vendors.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.vendors.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.vendors.bulk.post>[0]
            options: Parameters<typeof client.api.v1.vendors.bulk.post>[1]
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
  const mutationDefaults = getPostApiV1VendorsBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1VendorsIdUploadMutationKey() {
  return ['api', '/api/v1/vendors/{id}/upload', 'POST'] as const
}

export function getPostApiV1VendorsIdUploadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.vendors>['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.vendors>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.vendors>['upload']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.vendors>['upload']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.vendors>['upload']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VendorsIdUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .vendors(toValue(params))
        .upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VendorsIdUpload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.vendors>['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.vendors>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.vendors>['upload']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.vendors>['upload']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.vendors>['upload']['post']>[1]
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
  const mutationDefaults = getPostApiV1VendorsIdUploadMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1PaymentsQueryKey(
  options: Parameters<typeof client.api.v1.payments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/payments', keyArgs] as const
}

export function getApiV1PaymentsQueryOptions(
  options: Parameters<typeof client.api.v1.payments.get>[0],
) {
  return {
    queryKey: getApiV1PaymentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.payments.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Payments<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.payments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.payments.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.payments.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.payments.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1PaymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.payments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1PaymentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.payments.get({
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

export function getPostApiV1PaymentsMutationKey() {
  return ['api', '/api/v1/payments', 'POST'] as const
}

export function getPostApiV1PaymentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.payments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.payments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.payments.post>[0]
      options: Parameters<typeof client.api.v1.payments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PaymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.payments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Payments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.payments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.payments.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.payments.post>[0]
            options: Parameters<typeof client.api.v1.payments.post>[1]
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
  const mutationDefaults = getPostApiV1PaymentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1PaymentsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.payments>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.payments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/payments/{id}', toValue(params), keyArgs] as const
}

export function getApiV1PaymentsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.payments>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.payments>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1PaymentsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .payments(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1PaymentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.payments>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.payments>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.payments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.payments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1PaymentsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.payments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1PaymentsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .payments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1PaymentsIdMutationKey() {
  return ['api', '/api/v1/payments/{id}', 'PUT'] as const
}

export function getPutApiV1PaymentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.payments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.payments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.payments>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.payments>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.payments>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1PaymentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.payments(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1PaymentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.payments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.payments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.payments>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.payments>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.payments>['put']>[1]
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
  const mutationDefaults = getPutApiV1PaymentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1PaymentsIdMutationKey() {
  return ['api', '/api/v1/payments/{id}', 'DELETE'] as const
}

export function getDeleteApiV1PaymentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.payments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.payments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.payments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.payments>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.payments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1PaymentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.payments(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1PaymentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.payments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.payments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.payments>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.payments>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.payments>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1PaymentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1PaymentsIdEditQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.payments>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.payments>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/payments/{id}/edit', toValue(params), keyArgs] as const
}

export function getApiV1PaymentsIdEditQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.payments>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.payments>['edit']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1PaymentsIdEditQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .payments(toValue(params))
        .edit.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1PaymentsIdEdit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.payments>['edit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.payments>['edit']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.payments>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.payments>['edit']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.payments>['edit']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1PaymentsIdEditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.payments>['edit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1PaymentsIdEditQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .payments(toValue(params))
          .edit.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1PaymentsCreateQueryKey(
  options: Parameters<typeof client.api.v1.payments.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/payments/create', keyArgs] as const
}

export function getApiV1PaymentsCreateQueryOptions(
  options: Parameters<typeof client.api.v1.payments.create.get>[0],
) {
  return {
    queryKey: getApiV1PaymentsCreateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.payments.create.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1PaymentsCreate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.payments.create.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.payments.create.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.payments.create.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.payments.create.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1PaymentsCreateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.payments.create.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1PaymentsCreateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.payments.create.get({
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

export function getPostApiV1PaymentsRefundMutationKey() {
  return ['api', '/api/v1/payments/refund', 'POST'] as const
}

export function getPostApiV1PaymentsRefundMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.payments.refund.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.payments.refund.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.payments.refund.post>[0]
      options: Parameters<typeof client.api.v1.payments.refund.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PaymentsRefundMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.payments.refund.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1PaymentsRefund<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.payments.refund.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.payments.refund.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.payments.refund.post>[0]
            options: Parameters<typeof client.api.v1.payments.refund.post>[1]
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
  const mutationDefaults = getPostApiV1PaymentsRefundMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1PaymentsBulkMutationKey() {
  return ['api', '/api/v1/payments/bulk', 'POST'] as const
}

export function getPostApiV1PaymentsBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.payments.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.payments.bulk.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.payments.bulk.post>[0]
      options: Parameters<typeof client.api.v1.payments.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PaymentsBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.payments.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1PaymentsBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.payments.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.payments.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.payments.bulk.post>[0]
            options: Parameters<typeof client.api.v1.payments.bulk.post>[1]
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
  const mutationDefaults = getPostApiV1PaymentsBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1PaymentsIdUploadMutationKey() {
  return ['api', '/api/v1/payments/{id}/upload', 'POST'] as const
}

export function getPostApiV1PaymentsIdUploadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.payments>['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.payments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.payments>['upload']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.payments>['upload']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.payments>['upload']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PaymentsIdUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .payments(toValue(params))
        .upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1PaymentsIdUpload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.payments>['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.payments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.payments>['upload']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.payments>['upload']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.payments>['upload']['post']>[1]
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
  const mutationDefaults = getPostApiV1PaymentsIdUploadMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1EmailsClientHistoryClientMutationKey() {
  return ['api', '/api/v1/emails/clientHistory/{client}', 'POST'] as const
}

export function getPostApiV1EmailsClientHistoryClientMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.emails.clientHistory>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.emails.clientHistory>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.emails.clientHistory>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.emails.clientHistory>['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.emails.clientHistory>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1EmailsClientHistoryClientMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.emails
        .clientHistory(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1EmailsClientHistoryClient<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.emails.clientHistory>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.emails.clientHistory>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.emails.clientHistory>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.emails.clientHistory>['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.emails.clientHistory>['post']>[1]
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
  const mutationDefaults = getPostApiV1EmailsClientHistoryClientMutationOptions<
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

export function getPostApiV1EmailsEntityHistoryMutationKey() {
  return ['api', '/api/v1/emails/entityHistory', 'POST'] as const
}

export function getPostApiV1EmailsEntityHistoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.emails.entityHistory.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.emails.entityHistory.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.emails.entityHistory.post>[0]
      options: Parameters<typeof client.api.v1.emails.entityHistory.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1EmailsEntityHistoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.emails.entityHistory.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1EmailsEntityHistory<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.emails.entityHistory.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.emails.entityHistory.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.emails.entityHistory.post>[0]
            options: Parameters<typeof client.api.v1.emails.entityHistory.post>[1]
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
  const mutationDefaults = getPostApiV1EmailsEntityHistoryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ClientsQueryKey(options: Parameters<typeof client.api.v1.clients.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/clients', keyArgs] as const
}

export function getApiV1ClientsQueryOptions(
  options: Parameters<typeof client.api.v1.clients.get>[0],
) {
  return {
    queryKey: getApiV1ClientsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.clients.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Clients<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.clients.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.clients.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.clients.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.clients.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1ClientsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.clients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ClientsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.clients.get({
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

export function getPostApiV1ClientsMutationKey() {
  return ['api', '/api/v1/clients', 'POST'] as const
}

export function getPostApiV1ClientsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.clients.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.clients.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.clients.post>[0]
      options: Parameters<typeof client.api.v1.clients.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ClientsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.clients.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Clients<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.clients.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.clients.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.clients.post>[0]
            options: Parameters<typeof client.api.v1.clients.post>[1]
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
  const mutationDefaults = getPostApiV1ClientsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ClientsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.clients>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.clients>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/clients/{id}', toValue(params), keyArgs] as const
}

export function getApiV1ClientsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.clients>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.clients>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ClientsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .clients(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ClientsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.clients>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ClientsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.clients>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1ClientsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .clients(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1ClientsIdMutationKey() {
  return ['api', '/api/v1/clients/{id}', 'PUT'] as const
}

export function getPutApiV1ClientsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.clients>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.clients>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.clients>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ClientsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.clients(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1ClientsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.clients>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.clients>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.clients>['put']>[1]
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
  const mutationDefaults = getPutApiV1ClientsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1ClientsIdMutationKey() {
  return ['api', '/api/v1/clients/{id}', 'DELETE'] as const
}

export function getDeleteApiV1ClientsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.clients>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.clients>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.clients>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ClientsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.clients(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1ClientsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.clients>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.clients>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.clients>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1ClientsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ClientsIdEditQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.clients>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.clients>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/clients/{id}/edit', toValue(params), keyArgs] as const
}

export function getApiV1ClientsIdEditQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.clients>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.clients>['edit']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ClientsIdEditQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .clients(toValue(params))
        .edit.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ClientsIdEdit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['edit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['edit']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.clients>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['edit']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['edit']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ClientsIdEditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.clients>['edit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1ClientsIdEditQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .clients(toValue(params))
          .edit.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1ClientsCreateQueryKey(
  options: Parameters<typeof client.api.v1.clients.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/clients/create', keyArgs] as const
}

export function getApiV1ClientsCreateQueryOptions(
  options: Parameters<typeof client.api.v1.clients.create.get>[0],
) {
  return {
    queryKey: getApiV1ClientsCreateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.clients.create.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ClientsCreate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.clients.create.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.clients.create.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.clients.create.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.clients.create.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ClientsCreateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.clients.create.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ClientsCreateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.clients.create.get({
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

export function getPostApiV1ClientsBulkMutationKey() {
  return ['api', '/api/v1/clients/bulk', 'POST'] as const
}

export function getPostApiV1ClientsBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.clients.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.clients.bulk.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.clients.bulk.post>[0]
      options: Parameters<typeof client.api.v1.clients.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ClientsBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.clients.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ClientsBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.clients.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.clients.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.clients.bulk.post>[0]
            options: Parameters<typeof client.api.v1.clients.bulk.post>[1]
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
  const mutationDefaults = getPostApiV1ClientsBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ClientsIdUploadMutationKey() {
  return ['api', '/api/v1/clients/{id}/upload', 'POST'] as const
}

export function getPostApiV1ClientsIdUploadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.clients>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['upload']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.clients>['upload']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.clients>['upload']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ClientsIdUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .clients(toValue(params))
        .upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ClientsIdUpload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.clients>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['upload']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.clients>['upload']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.clients>['upload']['post']>[1]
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
  const mutationDefaults = getPostApiV1ClientsIdUploadMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1ClientsIdPurgeMutationKey() {
  return ['api', '/api/v1/clients/{id}/purge', 'POST'] as const
}

export function getPostApiV1ClientsIdPurgeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['purge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.clients>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['purge']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.clients>['purge']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.clients>['purge']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ClientsIdPurgeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.clients(toValue(params)).purge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ClientsIdPurge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['purge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.clients>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['purge']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.clients>['purge']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.clients>['purge']['post']>[1]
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
  const mutationDefaults = getPostApiV1ClientsIdPurgeMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiV1ClientsIdMergeableClientHashedIdMergeMutationKey() {
  return ['api', '/api/v1/clients/{id}/{mergeable_client_hashed_id}/merge', 'POST'] as const
}

export function getPostApiV1ClientsIdMergeableClientHashedIdMergeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.clients>>['merge']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.clients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.clients>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.clients>>['merge']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.clients>>['merge']['post']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.api.v1.clients>>['merge']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ClientsIdMergeableClientHashedIdMergeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .clients(toValue(params))(toValue(params2))
        .merge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ClientsIdMergeableClientHashedIdMerge<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.clients>>['merge']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.clients>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.clients>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.clients>>['merge']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.clients>>['merge']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.clients>>['merge']['post']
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
  const mutationDefaults = getPostApiV1ClientsIdMergeableClientHashedIdMergeMutationOptions<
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

export function getPostApiV1ClientStatementMutationKey() {
  return ['api', '/api/v1/client_statement', 'POST'] as const
}

export function getPostApiV1ClientStatementMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.client_statement.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.client_statement.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.client_statement.post>[0]
      options: Parameters<typeof client.api.v1.client_statement.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ClientStatementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.client_statement.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ClientStatement<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.client_statement.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.client_statement.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.client_statement.post>[0]
            options: Parameters<typeof client.api.v1.client_statement.post>[1]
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
  const mutationDefaults = getPostApiV1ClientStatementMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ReactivateEmailBounceIdMutationKey() {
  return ['api', '/api/v1/reactivate_email/{bounce_id}', 'POST'] as const
}

export function getPostApiV1ReactivateEmailBounceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.reactivate_email>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.reactivate_email>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.reactivate_email>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.reactivate_email>['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.reactivate_email>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReactivateEmailBounceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .reactivate_email(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ReactivateEmailBounceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.reactivate_email>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.reactivate_email>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.reactivate_email>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.reactivate_email>['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.reactivate_email>['post']>[1]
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
  const mutationDefaults = getPostApiV1ReactivateEmailBounceIdMutationOptions<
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

export function getPostApiV1ClientsClientUpdateTaxDataMutationKey() {
  return ['api', '/api/v1/clients/{client}/updateTaxData', 'POST'] as const
}

export function getPostApiV1ClientsClientUpdateTaxDataMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['updateTaxData']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.clients>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['updateTaxData']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.clients>['updateTaxData']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.clients>['updateTaxData']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ClientsClientUpdateTaxDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .clients(toValue(params))
        .updateTaxData.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ClientsClientUpdateTaxData<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['updateTaxData']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.clients>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['updateTaxData']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.clients>['updateTaxData']['post']>[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.clients>['updateTaxData']['post']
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
  const mutationDefaults = getPostApiV1ClientsClientUpdateTaxDataMutationOptions<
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

export function getPostApiV1ClientsClientDocumentsMutationKey() {
  return ['api', '/api/v1/clients/{client}/documents', 'POST'] as const
}

export function getPostApiV1ClientsClientDocumentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['documents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.clients>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['documents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.clients>['documents']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.clients>['documents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ClientsClientDocumentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .clients(toValue(params))
        .documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ClientsClientDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['documents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.clients>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['documents']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.clients>['documents']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.clients>['documents']['post']>[1]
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
  const mutationDefaults = getPostApiV1ClientsClientDocumentsMutationOptions<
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

export function getPostApiV1ClientsClientShowSettingsMutationKey() {
  return ['api', '/api/v1/clients/{client}/show_settings', 'POST'] as const
}

export function getPostApiV1ClientsClientShowSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['show_settings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.clients>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['show_settings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.clients>['show_settings']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.clients>['show_settings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ClientsClientShowSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .clients(toValue(params))
        .show_settings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ClientsClientShowSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['show_settings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.clients>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['show_settings']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.clients>['show_settings']['post']>[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.clients>['show_settings']['post']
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
  const mutationDefaults = getPostApiV1ClientsClientShowSettingsMutationOptions<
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

export function getApiV1ClientsClientVatStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.clients>[0]>,
) {
  return ['api', '/api/v1/clients/{client}/vat_status', toValue(params)] as const
}

export function getApiV1ClientsClientVatStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.clients>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.clients>['vat_status']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ClientsClientVatStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .clients(toValue(params))
        .vat_status.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ClientsClientVatStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['vat_status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['vat_status']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.clients>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['vat_status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['vat_status']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ClientsClientVatStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.clients>['vat_status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1ClientsClientVatStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .clients(toValue(params))
          .vat_status.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1PurchaseOrdersQueryKey(
  options: Parameters<typeof client.api.v1.purchase_orders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/purchase_orders', keyArgs] as const
}

export function getApiV1PurchaseOrdersQueryOptions(
  options: Parameters<typeof client.api.v1.purchase_orders.get>[0],
) {
  return {
    queryKey: getApiV1PurchaseOrdersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.purchase_orders.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1PurchaseOrders<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.purchase_orders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.purchase_orders.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.purchase_orders.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.purchase_orders.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1PurchaseOrdersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.purchase_orders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1PurchaseOrdersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.purchase_orders.get({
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

export function getPostApiV1PurchaseOrdersMutationKey() {
  return ['api', '/api/v1/purchase_orders', 'POST'] as const
}

export function getPostApiV1PurchaseOrdersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.purchase_orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.purchase_orders.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.purchase_orders.post>[0]
      options: Parameters<typeof client.api.v1.purchase_orders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PurchaseOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.purchase_orders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1PurchaseOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.purchase_orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.purchase_orders.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.purchase_orders.post>[0]
            options: Parameters<typeof client.api.v1.purchase_orders.post>[1]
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
  const mutationDefaults = getPostApiV1PurchaseOrdersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1PurchaseOrdersIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.purchase_orders>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.purchase_orders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/purchase_orders/{id}', toValue(params), keyArgs] as const
}

export function getApiV1PurchaseOrdersIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.purchase_orders>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.purchase_orders>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1PurchaseOrdersIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .purchase_orders(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1PurchaseOrdersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.purchase_orders>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1PurchaseOrdersIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.purchase_orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1PurchaseOrdersIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .purchase_orders(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1PurchaseOrdersIdMutationKey() {
  return ['api', '/api/v1/purchase_orders/{id}', 'PUT'] as const
}

export function getPutApiV1PurchaseOrdersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.purchase_orders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.purchase_orders>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.purchase_orders>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1PurchaseOrdersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .purchase_orders(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1PurchaseOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.purchase_orders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.purchase_orders>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.purchase_orders>['put']>[1]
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
  const mutationDefaults = getPutApiV1PurchaseOrdersIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiV1PurchaseOrdersIdMutationKey() {
  return ['api', '/api/v1/purchase_orders/{id}', 'DELETE'] as const
}

export function getDeleteApiV1PurchaseOrdersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.purchase_orders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.purchase_orders>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.purchase_orders>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1PurchaseOrdersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .purchase_orders(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1PurchaseOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.purchase_orders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.purchase_orders>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.purchase_orders>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1PurchaseOrdersIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1PurchaseOrdersIdEditQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.purchase_orders>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.purchase_orders>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/purchase_orders/{id}/edit', toValue(params), keyArgs] as const
}

export function getApiV1PurchaseOrdersIdEditQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.purchase_orders>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.purchase_orders>['edit']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1PurchaseOrdersIdEditQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .purchase_orders(toValue(params))
        .edit.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1PurchaseOrdersIdEdit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>['edit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>['edit']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.purchase_orders>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>['edit']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>['edit']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1PurchaseOrdersIdEditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.purchase_orders>['edit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1PurchaseOrdersIdEditQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .purchase_orders(toValue(params))
          .edit.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1PurchaseOrdersCreateQueryKey(
  options: Parameters<typeof client.api.v1.purchase_orders.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/purchase_orders/create', keyArgs] as const
}

export function getApiV1PurchaseOrdersCreateQueryOptions(
  options: Parameters<typeof client.api.v1.purchase_orders.create.get>[0],
) {
  return {
    queryKey: getApiV1PurchaseOrdersCreateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.purchase_orders.create.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1PurchaseOrdersCreate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.purchase_orders.create.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.purchase_orders.create.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.purchase_orders.create.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.purchase_orders.create.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1PurchaseOrdersCreateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.purchase_orders.create.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1PurchaseOrdersCreateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.purchase_orders.create.get({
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

export function getPostApiV1PurchaseOrdersBulkMutationKey() {
  return ['api', '/api/v1/purchase_orders/bulk', 'POST'] as const
}

export function getPostApiV1PurchaseOrdersBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.purchase_orders.bulk.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.purchase_orders.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.purchase_orders.bulk.post>[0]
      options: Parameters<typeof client.api.v1.purchase_orders.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PurchaseOrdersBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.purchase_orders.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1PurchaseOrdersBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.purchase_orders.bulk.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.purchase_orders.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.purchase_orders.bulk.post>[0]
            options: Parameters<typeof client.api.v1.purchase_orders.bulk.post>[1]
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
  const mutationDefaults = getPostApiV1PurchaseOrdersBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1PurchaseOrdersIdActionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.purchase_orders>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.purchase_orders>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/purchase_orders/{id}/{action}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getApiV1PurchaseOrdersIdActionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.purchase_orders>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.purchase_orders>>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1PurchaseOrdersIdActionQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .purchase_orders(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1PurchaseOrdersIdAction<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.purchase_orders>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.v1.purchase_orders>>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1PurchaseOrdersIdActionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1PurchaseOrdersIdActionQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .purchase_orders(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1PurchaseOrdersIdUploadMutationKey() {
  return ['api', '/api/v1/purchase_orders/{id}/upload', 'POST'] as const
}

export function getPostApiV1PurchaseOrdersIdUploadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.purchase_orders>['upload']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.purchase_orders>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>['upload']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.purchase_orders>['upload']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.purchase_orders>['upload']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PurchaseOrdersIdUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .purchase_orders(toValue(params))
        .upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1PurchaseOrdersIdUpload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.purchase_orders>['upload']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.purchase_orders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>['upload']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.purchase_orders>['upload']['post']>[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.purchase_orders>['upload']['post']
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
  const mutationDefaults = getPostApiV1PurchaseOrdersIdUploadMutationOptions<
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

export function getApiV1PurchaseOrderInvitationKeyDownloadQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.purchase_order>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.purchase_order>['download']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/purchase_order/{invitation_key}/download',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiV1PurchaseOrderInvitationKeyDownloadQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.purchase_order>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.purchase_order>['download']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1PurchaseOrderInvitationKeyDownloadQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .purchase_order(toValue(params))
        .download.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1PurchaseOrderInvitationKeyDownload<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_order>['download']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.purchase_order>['download']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.purchase_order>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_order>['download']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_order>['download']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1PurchaseOrderInvitationKeyDownloadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.purchase_order>['download']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiV1PurchaseOrderInvitationKeyDownloadQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .purchase_order(toValue(params))
          .download.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiV1ChartsChartSummaryMutationKey() {
  return ['api', '/api/v1/charts/chart_summary', 'POST'] as const
}

export function getPostApiV1ChartsChartSummaryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.charts.chart_summary.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.charts.chart_summary.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.charts.chart_summary.post>[0]
      options: Parameters<typeof client.api.v1.charts.chart_summary.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChartsChartSummaryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.charts.chart_summary.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ChartsChartSummary<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.charts.chart_summary.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.charts.chart_summary.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.charts.chart_summary.post>[0]
            options: Parameters<typeof client.api.v1.charts.chart_summary.post>[1]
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
  const mutationDefaults = getPostApiV1ChartsChartSummaryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ChartsEntityTotalsMutationKey() {
  return ['api', '/api/v1/charts/entity_totals', 'POST'] as const
}

export function getPostApiV1ChartsEntityTotalsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.charts.entity_totals.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.charts.entity_totals.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.charts.entity_totals.post>[0]
      options: Parameters<typeof client.api.v1.charts.entity_totals.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChartsEntityTotalsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.charts.entity_totals.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ChartsEntityTotals<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.charts.entity_totals.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.charts.entity_totals.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.charts.entity_totals.post>[0]
            options: Parameters<typeof client.api.v1.charts.entity_totals.post>[1]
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
  const mutationDefaults = getPostApiV1ChartsEntityTotalsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ChartsAnalyticsSummaryMutationKey() {
  return ['api', '/api/v1/charts/analytics_summary', 'POST'] as const
}

export function getPostApiV1ChartsAnalyticsSummaryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.charts.analytics_summary.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.charts.analytics_summary.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.charts.analytics_summary.post>[0]
      options: Parameters<typeof client.api.v1.charts.analytics_summary.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChartsAnalyticsSummaryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.charts.analytics_summary.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ChartsAnalyticsSummary<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.charts.analytics_summary.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.charts.analytics_summary.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.charts.analytics_summary.post>[0]
            options: Parameters<typeof client.api.v1.charts.analytics_summary.post>[1]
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
  const mutationDefaults = getPostApiV1ChartsAnalyticsSummaryMutationOptions<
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

export function getPostApiV1ChartsAnalyticsTotalsMutationKey() {
  return ['api', '/api/v1/charts/analytics_totals', 'POST'] as const
}

export function getPostApiV1ChartsAnalyticsTotalsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.charts.analytics_totals.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.charts.analytics_totals.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.charts.analytics_totals.post>[0]
      options: Parameters<typeof client.api.v1.charts.analytics_totals.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChartsAnalyticsTotalsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.charts.analytics_totals.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ChartsAnalyticsTotals<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.charts.analytics_totals.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.charts.analytics_totals.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.charts.analytics_totals.post>[0]
            options: Parameters<typeof client.api.v1.charts.analytics_totals.post>[1]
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
  const mutationDefaults = getPostApiV1ChartsAnalyticsTotalsMutationOptions<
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

export function getPostApiV1ChartsCashflowForecastMutationKey() {
  return ['api', '/api/v1/charts/cashflow_forecast', 'POST'] as const
}

export function getPostApiV1ChartsCashflowForecastMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.charts.cashflow_forecast.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.charts.cashflow_forecast.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.charts.cashflow_forecast.post>[0]
      options: Parameters<typeof client.api.v1.charts.cashflow_forecast.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChartsCashflowForecastMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.charts.cashflow_forecast.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ChartsCashflowForecast<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.charts.cashflow_forecast.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.charts.cashflow_forecast.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.charts.cashflow_forecast.post>[0]
            options: Parameters<typeof client.api.v1.charts.cashflow_forecast.post>[1]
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
  const mutationDefaults = getPostApiV1ChartsCashflowForecastMutationOptions<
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

export function getPostApiV1ChartsClientPaymentAnalyticsMutationKey() {
  return ['api', '/api/v1/charts/client_payment_analytics', 'POST'] as const
}

export function getPostApiV1ChartsClientPaymentAnalyticsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.charts.client_payment_analytics.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.charts.client_payment_analytics.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.charts.client_payment_analytics.post>[0]
      options: Parameters<typeof client.api.v1.charts.client_payment_analytics.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChartsClientPaymentAnalyticsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.charts.client_payment_analytics.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ChartsClientPaymentAnalytics<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.charts.client_payment_analytics.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.charts.client_payment_analytics.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.charts.client_payment_analytics.post>[0]
            options: Parameters<typeof client.api.v1.charts.client_payment_analytics.post>[1]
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
  const mutationDefaults = getPostApiV1ChartsClientPaymentAnalyticsMutationOptions<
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

export function getPostApiV1ChartsProjectAnalyticsProjectMutationKey() {
  return ['api', '/api/v1/charts/project_analytics/{project}', 'POST'] as const
}

export function getPostApiV1ChartsProjectAnalyticsProjectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.charts.project_analytics>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.charts.project_analytics>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.charts.project_analytics>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.charts.project_analytics>['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.charts.project_analytics>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChartsProjectAnalyticsProjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.charts
        .project_analytics(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ChartsProjectAnalyticsProject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.charts.project_analytics>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.charts.project_analytics>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.charts.project_analytics>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.charts.project_analytics>['post']>[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.charts.project_analytics>['post']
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
  const mutationDefaults = getPostApiV1ChartsProjectAnalyticsProjectMutationOptions<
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

export function getPostApiV1ChartsProjectBurnupProjectMutationKey() {
  return ['api', '/api/v1/charts/project_burnup/{project}', 'POST'] as const
}

export function getPostApiV1ChartsProjectBurnupProjectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.charts.project_burnup>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.charts.project_burnup>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.charts.project_burnup>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.charts.project_burnup>['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.charts.project_burnup>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChartsProjectBurnupProjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.charts
        .project_burnup(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ChartsProjectBurnupProject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.charts.project_burnup>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.charts.project_burnup>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.charts.project_burnup>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.charts.project_burnup>['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.charts.project_burnup>['post']>[1]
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
  const mutationDefaults = getPostApiV1ChartsProjectBurnupProjectMutationOptions<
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

export function getApiV1ProductsQueryKey(
  options: Parameters<typeof client.api.v1.products.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/products', keyArgs] as const
}

export function getApiV1ProductsQueryOptions(
  options: Parameters<typeof client.api.v1.products.get>[0],
) {
  return {
    queryKey: getApiV1ProductsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.products.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Products<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.products.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.products.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.products.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.products.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1ProductsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.products.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ProductsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.products.get({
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

export function getPostApiV1ProductsMutationKey() {
  return ['api', '/api/v1/products', 'POST'] as const
}

export function getPostApiV1ProductsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.products.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.products.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.products.post>[0]
      options: Parameters<typeof client.api.v1.products.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ProductsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.products.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Products<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.products.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.products.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.products.post>[0]
            options: Parameters<typeof client.api.v1.products.post>[1]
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
  const mutationDefaults = getPostApiV1ProductsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ProductsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.products>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.products>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/products/{id}', toValue(params), keyArgs] as const
}

export function getApiV1ProductsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.products>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.products>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ProductsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .products(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ProductsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.products>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.products>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.products>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.products>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.products>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ProductsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.products>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1ProductsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .products(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiV1ProductsIdMutationKey() {
  return ['api', '/api/v1/products/{id}', 'PUT'] as const
}

export function getPutApiV1ProductsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.products>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.products>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.products>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.products>['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.products>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ProductsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.products(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1ProductsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.products>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.products>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.products>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.products>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.products>['put']>[1]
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
  const mutationDefaults = getPutApiV1ProductsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1ProductsIdMutationKey() {
  return ['api', '/api/v1/products/{id}', 'DELETE'] as const
}

export function getDeleteApiV1ProductsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.products>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.products>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.products>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.products>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.products>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ProductsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.products(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1ProductsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.products>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.products>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.products>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.products>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.products>['delete']>[1]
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
  const mutationDefaults = getDeleteApiV1ProductsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ProductsIdEditQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.products>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.products>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/products/{id}/edit', toValue(params), keyArgs] as const
}

export function getApiV1ProductsIdEditQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.products>[0]>,
  options: Parameters<ReturnType<typeof client.api.v1.products>['edit']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1ProductsIdEditQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1
        .products(toValue(params))
        .edit.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ProductsIdEdit<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.products>['edit']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.products>['edit']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.products>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.products>['edit']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.products>['edit']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ProductsIdEditQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.products>['edit']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1ProductsIdEditQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1
          .products(toValue(params))
          .edit.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV1ProductsCreateQueryKey(
  options: Parameters<typeof client.api.v1.products.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/products/create', keyArgs] as const
}

export function getApiV1ProductsCreateQueryOptions(
  options: Parameters<typeof client.api.v1.products.create.get>[0],
) {
  return {
    queryKey: getApiV1ProductsCreateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.products.create.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ProductsCreate<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.products.create.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.products.create.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.products.create.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v1.products.create.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ProductsCreateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.products.create.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ProductsCreateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.products.create.get({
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

export function getPostApiV1ProductsBulkMutationKey() {
  return ['api', '/api/v1/products/bulk', 'POST'] as const
}

export function getPostApiV1ProductsBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.products.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.products.bulk.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.products.bulk.post>[0]
      options: Parameters<typeof client.api.v1.products.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ProductsBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.products.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ProductsBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.products.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.products.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.products.bulk.post>[0]
            options: Parameters<typeof client.api.v1.products.bulk.post>[1]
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
  const mutationDefaults = getPostApiV1ProductsBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ProductsIdUploadMutationKey() {
  return ['api', '/api/v1/products/{id}/upload', 'POST'] as const
}

export function getPostApiV1ProductsIdUploadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.products>['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.v1.products>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.products>['upload']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.products>['upload']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.products>['upload']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ProductsIdUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .products(toValue(params))
        .upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ProductsIdUpload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.products>['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v1.products>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.products>['upload']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.products>['upload']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.products>['upload']['post']>[1]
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
  const mutationDefaults = getPostApiV1ProductsIdUploadMutationOptions<TError, TOnMutateResult>(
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
