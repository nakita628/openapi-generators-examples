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

export function getAvatarKey() {
  return ['avatar'] as const
}

export function getApiV1EmailInboxListQueryKey(
  options: Parameters<(typeof client.api.v1)['email-inbox.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/email-inbox.list', keyArgs] as const
}

export function getApiV1EmailInboxListQueryOptions(
  options: Parameters<(typeof client.api.v1)['email-inbox.list']['get']>[0],
) {
  return {
    queryKey: getApiV1EmailInboxListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['email-inbox.list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1EmailInboxList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['email-inbox.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['email-inbox.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['email-inbox.list']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['email-inbox.list']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1EmailInboxListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['email-inbox.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1EmailInboxListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['email-inbox.list'].get({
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

export function getPostApiV1EmailInboxMutationKey() {
  return ['api', '/api/v1/email-inbox', 'POST'] as const
}

export function getPostApiV1EmailInboxMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['email-inbox']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['email-inbox']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['email-inbox']['post']>[0]
      options: Parameters<(typeof client.api.v1)['email-inbox']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1EmailInboxMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['email-inbox'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1EmailInbox<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['email-inbox']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['email-inbox']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['email-inbox']['post']>[0]
            options: Parameters<(typeof client.api.v1)['email-inbox']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1EmailInboxMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1EmailInboxIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['email-inbox']>[0]>,
) {
  return ['api', '/api/v1/email-inbox/{_id}', toValue(params)] as const
}

export function getApiV1EmailInboxIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['email-inbox']>[0]>,
  options: Parameters<ReturnType<(typeof client.api.v1)['email-inbox']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV1EmailInboxIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['email-inbox'](toValue(params)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1EmailInboxId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['email-inbox']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['email-inbox']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['email-inbox']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v1)['email-inbox']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v1)['email-inbox']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1EmailInboxIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.api.v1)['email-inbox']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV1EmailInboxIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['email-inbox'](toValue(params)).get({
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

export function getDeleteApiV1EmailInboxIdMutationKey() {
  return ['api', '/api/v1/email-inbox/{_id}', 'DELETE'] as const
}

export function getDeleteApiV1EmailInboxIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['email-inbox']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['email-inbox']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['email-inbox']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api.v1)['email-inbox']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client.api.v1)['email-inbox']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1EmailInboxIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['email-inbox'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1EmailInboxId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['email-inbox']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['email-inbox']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v1)['email-inbox']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api.v1)['email-inbox']>['delete']>[0]
            options: Parameters<ReturnType<(typeof client.api.v1)['email-inbox']>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1EmailInboxIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1EmailInboxSearchQueryKey(
  options: Parameters<(typeof client.api.v1)['email-inbox.search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/email-inbox.search', keyArgs] as const
}

export function getApiV1EmailInboxSearchQueryOptions(
  options: Parameters<(typeof client.api.v1)['email-inbox.search']['get']>[0],
) {
  return {
    queryKey: getApiV1EmailInboxSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['email-inbox.search'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1EmailInboxSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['email-inbox.search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['email-inbox.search']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['email-inbox.search']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['email-inbox.search']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1EmailInboxSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['email-inbox.search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1EmailInboxSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['email-inbox.search'].get({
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

export function getPostApiV1EmailInboxSendTestIdMutationKey() {
  return ['api', '/api/v1/email-inbox.send-test/{_id}', 'POST'] as const
}

export function getPostApiV1EmailInboxSendTestIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['email-inbox.send-test']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['email-inbox.send-test']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.v1)['email-inbox.send-test']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api.v1)['email-inbox.send-test']>['post']>[0]
      options: Parameters<ReturnType<(typeof client.api.v1)['email-inbox.send-test']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1EmailInboxSendTestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['email-inbox.send-test'](toValue(params)).post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1EmailInboxSendTestId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['email-inbox.send-test']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v1)['email-inbox.send-test']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api.v1)['email-inbox.send-test']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.api.v1)['email-inbox.send-test']>['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.api.v1)['email-inbox.send-test']>['post']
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
  const mutationDefaults = getPostApiV1EmailInboxSendTestIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiV1ShieldSvgQueryKey(
  options: Parameters<(typeof client.api.v1)['shield.svg']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/shield.svg', keyArgs] as const
}

export function getApiV1ShieldSvgQueryOptions(
  options: Parameters<(typeof client.api.v1)['shield.svg']['get']>[0],
) {
  return {
    queryKey: getApiV1ShieldSvgQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['shield.svg'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ShieldSvg<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['shield.svg']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['shield.svg']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['shield.svg']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['shield.svg']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ShieldSvgQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['shield.svg']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ShieldSvgQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['shield.svg'].get({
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

export function getApiV1SpotlightQueryKey(
  options: Parameters<typeof client.api.v1.spotlight.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/spotlight', keyArgs] as const
}

export function getApiV1SpotlightQueryOptions(
  options: Parameters<typeof client.api.v1.spotlight.get>[0],
) {
  return {
    queryKey: getApiV1SpotlightQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1.spotlight.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1Spotlight<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.spotlight.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.spotlight.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.spotlight.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v1.spotlight.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV1SpotlightQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.spotlight.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1SpotlightQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1.spotlight.get({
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

export function getApiV1SmtpCheckQueryKey() {
  return ['api', '/api/v1/smtp.check'] as const
}

export function getApiV1SmtpCheckQueryOptions(
  options: Parameters<(typeof client.api.v1)['smtp.check']['get']>[0],
) {
  return {
    queryKey: getApiV1SmtpCheckQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['smtp.check'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1SmtpCheck<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['smtp.check']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['smtp.check']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['smtp.check']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['smtp.check']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1SmtpCheckQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['smtp.check']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1SmtpCheckQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['smtp.check'].get({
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

export function getPostApiV1FingerprintMutationKey() {
  return ['api', '/api/v1/fingerprint', 'POST'] as const
}

export function getPostApiV1FingerprintMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.fingerprint.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.fingerprint.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.fingerprint.post>[0]
      options: Parameters<typeof client.api.v1.fingerprint.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1FingerprintMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.fingerprint.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Fingerprint<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.fingerprint.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.fingerprint.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.fingerprint.post>[0]
            options: Parameters<typeof client.api.v1.fingerprint.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1FingerprintMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1LicensesInfoQueryKey() {
  return ['api', '/api/v1/licenses.info'] as const
}

export function getApiV1LicensesInfoQueryOptions(
  options: Parameters<(typeof client.api.v1)['licenses.info']['get']>[0],
) {
  return {
    queryKey: getApiV1LicensesInfoQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['licenses.info'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1LicensesInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['licenses.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['licenses.info']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['licenses.info']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['licenses.info']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1LicensesInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['licenses.info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1LicensesInfoQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['licenses.info'].get({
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

export function getPostApiV1LicensesAddMutationKey() {
  return ['api', '/api/v1/licenses.add', 'POST'] as const
}

export function getPostApiV1LicensesAddMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['licenses.add']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['licenses.add']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['licenses.add']['post']>[0]
      options: Parameters<(typeof client.api.v1)['licenses.add']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LicensesAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['licenses.add'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LicensesAdd<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['licenses.add']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['licenses.add']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['licenses.add']['post']>[0]
            options: Parameters<(typeof client.api.v1)['licenses.add']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LicensesAddMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1LicensesValidateMutationKey() {
  return ['api', '/api/v1/licenses.validate', 'POST'] as const
}

export function getPostApiV1LicensesValidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['licenses.validate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['licenses.validate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['licenses.validate']['post']>[0]
      options: Parameters<(typeof client.api.v1)['licenses.validate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LicensesValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['licenses.validate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1LicensesValidate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['licenses.validate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['licenses.validate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['licenses.validate']['post']>[0]
            options: Parameters<(typeof client.api.v1)['licenses.validate']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1LicensesValidateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1LicensesMaxActiveUsersQueryKey() {
  return ['api', '/api/v1/licenses.maxActiveUsers'] as const
}

export function getApiV1LicensesMaxActiveUsersQueryOptions(
  options: Parameters<(typeof client.api.v1)['licenses.maxActiveUsers']['get']>[0],
) {
  return {
    queryKey: getApiV1LicensesMaxActiveUsersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['licenses.maxActiveUsers'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1LicensesMaxActiveUsers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['licenses.maxActiveUsers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['licenses.maxActiveUsers']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['licenses.maxActiveUsers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['licenses.maxActiveUsers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1LicensesMaxActiveUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['licenses.maxActiveUsers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1LicensesMaxActiveUsersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['licenses.maxActiveUsers'].get({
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

export function getApiV1CommandsGetQueryKey(
  options: Parameters<(typeof client.api.v1)['commands.get']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/commands.get', keyArgs] as const
}

export function getApiV1CommandsGetQueryOptions(
  options: Parameters<(typeof client.api.v1)['commands.get']['get']>[0],
) {
  return {
    queryKey: getApiV1CommandsGetQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['commands.get'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CommandsGet<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['commands.get']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['commands.get']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['commands.get']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['commands.get']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CommandsGetQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['commands.get']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1CommandsGetQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['commands.get'].get({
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

export function getApiV1CommandsListQueryKey(
  options: Parameters<(typeof client.api.v1)['commands.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/commands.list', keyArgs] as const
}

export function getApiV1CommandsListQueryOptions(
  options: Parameters<(typeof client.api.v1)['commands.list']['get']>[0],
) {
  return {
    queryKey: getApiV1CommandsListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['commands.list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CommandsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['commands.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['commands.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['commands.list']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['commands.list']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CommandsListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['commands.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1CommandsListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['commands.list'].get({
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

export function getApiV1CommandsPreviewQueryKey(
  options: Parameters<(typeof client.api.v1)['commands.preview']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/commands.preview', keyArgs] as const
}

export function getApiV1CommandsPreviewQueryOptions(
  options: Parameters<(typeof client.api.v1)['commands.preview']['get']>[0],
) {
  return {
    queryKey: getApiV1CommandsPreviewQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['commands.preview'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CommandsPreview<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['commands.preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['commands.preview']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['commands.preview']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['commands.preview']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CommandsPreviewQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['commands.preview']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1CommandsPreviewQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['commands.preview'].get({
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

export function getPostApiV1CommandsPreviewMutationKey() {
  return ['api', '/api/v1/commands.preview', 'POST'] as const
}

export function getPostApiV1CommandsPreviewMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['commands.preview']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['commands.preview']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['commands.preview']['post']>[0]
      options: Parameters<(typeof client.api.v1)['commands.preview']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CommandsPreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['commands.preview'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1CommandsPreview<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['commands.preview']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['commands.preview']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['commands.preview']['post']>[0]
            options: Parameters<(typeof client.api.v1)['commands.preview']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1CommandsPreviewMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1CommandsRunMutationKey() {
  return ['api', '/api/v1/commands.run', 'POST'] as const
}

export function getPostApiV1CommandsRunMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['commands.run']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['commands.run']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['commands.run']['post']>[0]
      options: Parameters<(typeof client.api.v1)['commands.run']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CommandsRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['commands.run'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1CommandsRun<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['commands.run']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['commands.run']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['commands.run']['post']>[0]
            options: Parameters<(typeof client.api.v1)['commands.run']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1CommandsRunMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1MailerMutationKey() {
  return ['api', '/api/v1/mailer', 'POST'] as const
}

export function getPostApiV1MailerMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.mailer.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.mailer.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.mailer.post>[0]
      options: Parameters<typeof client.api.v1.mailer.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1MailerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.mailer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Mailer<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.mailer.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.mailer.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.mailer.post>[0]
            options: Parameters<typeof client.api.v1.mailer.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1MailerMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1MailerUnsubscribeMutationKey() {
  return ['api', '/api/v1/mailer.unsubscribe', 'POST'] as const
}

export function getPostApiV1MailerUnsubscribeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['mailer.unsubscribe']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['mailer.unsubscribe']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['mailer.unsubscribe']['post']>[0]
      options: Parameters<(typeof client.api.v1)['mailer.unsubscribe']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1MailerUnsubscribeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['mailer.unsubscribe'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1MailerUnsubscribe<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['mailer.unsubscribe']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['mailer.unsubscribe']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['mailer.unsubscribe']['post']>[0]
            options: Parameters<(typeof client.api.v1)['mailer.unsubscribe']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1MailerUnsubscribeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1CalendarEventsListQueryKey(
  options: Parameters<(typeof client.api.v1)['calendar-events.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/calendar-events.list', keyArgs] as const
}

export function getApiV1CalendarEventsListQueryOptions(
  options: Parameters<(typeof client.api.v1)['calendar-events.list']['get']>[0],
) {
  return {
    queryKey: getApiV1CalendarEventsListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['calendar-events.list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CalendarEventsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['calendar-events.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['calendar-events.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['calendar-events.list']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['calendar-events.list']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CalendarEventsListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['calendar-events.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1CalendarEventsListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['calendar-events.list'].get({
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

export function getApiV1CalendarEventsInfoQueryKey(
  options: Parameters<(typeof client.api.v1)['calendar-events.info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/calendar-events.info', keyArgs] as const
}

export function getApiV1CalendarEventsInfoQueryOptions(
  options: Parameters<(typeof client.api.v1)['calendar-events.info']['get']>[0],
) {
  return {
    queryKey: getApiV1CalendarEventsInfoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['calendar-events.info'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1CalendarEventsInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['calendar-events.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['calendar-events.info']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['calendar-events.info']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['calendar-events.info']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1CalendarEventsInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['calendar-events.info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1CalendarEventsInfoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['calendar-events.info'].get({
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

export function getPostApiV1CalendarEventsCreateMutationKey() {
  return ['api', '/api/v1/calendar-events.create', 'POST'] as const
}

export function getPostApiV1CalendarEventsCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['calendar-events.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['calendar-events.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['calendar-events.create']['post']>[0]
      options: Parameters<(typeof client.api.v1)['calendar-events.create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CalendarEventsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['calendar-events.create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1CalendarEventsCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['calendar-events.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['calendar-events.create']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['calendar-events.create']['post']>[0]
            options: Parameters<(typeof client.api.v1)['calendar-events.create']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1CalendarEventsCreateMutationOptions<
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

export function getPostApiV1CalendarEventsUpdateMutationKey() {
  return ['api', '/api/v1/calendar-events.update', 'POST'] as const
}

export function getPostApiV1CalendarEventsUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['calendar-events.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['calendar-events.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['calendar-events.update']['post']>[0]
      options: Parameters<(typeof client.api.v1)['calendar-events.update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CalendarEventsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['calendar-events.update'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1CalendarEventsUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['calendar-events.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['calendar-events.update']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['calendar-events.update']['post']>[0]
            options: Parameters<(typeof client.api.v1)['calendar-events.update']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1CalendarEventsUpdateMutationOptions<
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

export function getPostApiV1CalendarEventsDeleteMutationKey() {
  return ['api', '/api/v1/calendar-events.delete', 'POST'] as const
}

export function getPostApiV1CalendarEventsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['calendar-events.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['calendar-events.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['calendar-events.delete']['post']>[0]
      options: Parameters<(typeof client.api.v1)['calendar-events.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CalendarEventsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['calendar-events.delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1CalendarEventsDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['calendar-events.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['calendar-events.delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['calendar-events.delete']['post']>[0]
            options: Parameters<(typeof client.api.v1)['calendar-events.delete']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1CalendarEventsDeleteMutationOptions<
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

export function getPostApiV1CalendarEventsImportMutationKey() {
  return ['api', '/api/v1/calendar-events.import', 'POST'] as const
}

export function getPostApiV1CalendarEventsImportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['calendar-events.import']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['calendar-events.import']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['calendar-events.import']['post']>[0]
      options: Parameters<(typeof client.api.v1)['calendar-events.import']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CalendarEventsImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['calendar-events.import'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1CalendarEventsImport<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['calendar-events.import']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['calendar-events.import']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['calendar-events.import']['post']>[0]
            options: Parameters<(typeof client.api.v1)['calendar-events.import']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1CalendarEventsImportMutationOptions<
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

export function getPostApiV1ExchangeTestConnectionMutationKey() {
  return ['api', '/api/v1/exchange.testConnection', 'POST'] as const
}

export function getPostApiV1ExchangeTestConnectionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['exchange.testConnection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['exchange.testConnection']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.v1)['exchange.testConnection']['post']>[0]
      options: Parameters<(typeof client.api.v1)['exchange.testConnection']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ExchangeTestConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['exchange.testConnection'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ExchangeTestConnection<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['exchange.testConnection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['exchange.testConnection']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.api.v1)['exchange.testConnection']['post']>[0]
            options: Parameters<(typeof client.api.v1)['exchange.testConnection']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ExchangeTestConnectionMutationOptions<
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

export function getPostApiV1ExchangeSyncMyCalendarMutationKey() {
  return ['api', '/api/v1/exchange.syncMyCalendar', 'POST'] as const
}

export function getPostApiV1ExchangeSyncMyCalendarMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['exchange.syncMyCalendar']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['exchange.syncMyCalendar']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.v1)['exchange.syncMyCalendar']['post']>[0]
      options: Parameters<(typeof client.api.v1)['exchange.syncMyCalendar']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ExchangeSyncMyCalendarMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['exchange.syncMyCalendar'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ExchangeSyncMyCalendar<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['exchange.syncMyCalendar']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['exchange.syncMyCalendar']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.api.v1)['exchange.syncMyCalendar']['post']>[0]
            options: Parameters<(typeof client.api.v1)['exchange.syncMyCalendar']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ExchangeSyncMyCalendarMutationOptions<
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

export function getPostApiV1ExchangeSyncMyContactsMutationKey() {
  return ['api', '/api/v1/exchange.syncMyContacts', 'POST'] as const
}

export function getPostApiV1ExchangeSyncMyContactsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['exchange.syncMyContacts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['exchange.syncMyContacts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.api.v1)['exchange.syncMyContacts']['post']>[0]
      options: Parameters<(typeof client.api.v1)['exchange.syncMyContacts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ExchangeSyncMyContactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['exchange.syncMyContacts'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ExchangeSyncMyContacts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['exchange.syncMyContacts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['exchange.syncMyContacts']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.api.v1)['exchange.syncMyContacts']['post']>[0]
            options: Parameters<(typeof client.api.v1)['exchange.syncMyContacts']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ExchangeSyncMyContactsMutationOptions<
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

export function getApiV1ContactsListQueryKey(
  options: Parameters<(typeof client.api.v1)['contacts.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/contacts.list', keyArgs] as const
}

export function getApiV1ContactsListQueryOptions(
  options: Parameters<(typeof client.api.v1)['contacts.list']['get']>[0],
) {
  return {
    queryKey: getApiV1ContactsListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['contacts.list'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ContactsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['contacts.list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['contacts.list']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['contacts.list']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['contacts.list']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ContactsListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['contacts.list']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ContactsListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['contacts.list'].get({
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

export function getApiV1ContactsInfoQueryKey(
  options: Parameters<(typeof client.api.v1)['contacts.info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/contacts.info', keyArgs] as const
}

export function getApiV1ContactsInfoQueryOptions(
  options: Parameters<(typeof client.api.v1)['contacts.info']['get']>[0],
) {
  return {
    queryKey: getApiV1ContactsInfoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v1['contacts.info'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV1ContactsInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['contacts.info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['contacts.info']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['contacts.info']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['contacts.info']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV1ContactsInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.v1)['contacts.info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV1ContactsInfoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v1['contacts.info'].get({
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

export function getPostApiV1ContactsCreateMutationKey() {
  return ['api', '/api/v1/contacts.create', 'POST'] as const
}

export function getPostApiV1ContactsCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['contacts.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['contacts.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['contacts.create']['post']>[0]
      options: Parameters<(typeof client.api.v1)['contacts.create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ContactsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['contacts.create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ContactsCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['contacts.create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['contacts.create']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['contacts.create']['post']>[0]
            options: Parameters<(typeof client.api.v1)['contacts.create']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ContactsCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ContactsUpdateMutationKey() {
  return ['api', '/api/v1/contacts.update', 'POST'] as const
}

export function getPostApiV1ContactsUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['contacts.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['contacts.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['contacts.update']['post']>[0]
      options: Parameters<(typeof client.api.v1)['contacts.update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ContactsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['contacts.update'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ContactsUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['contacts.update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['contacts.update']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['contacts.update']['post']>[0]
            options: Parameters<(typeof client.api.v1)['contacts.update']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ContactsUpdateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ContactsDeleteMutationKey() {
  return ['api', '/api/v1/contacts.delete', 'POST'] as const
}

export function getPostApiV1ContactsDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['contacts.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['contacts.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['contacts.delete']['post']>[0]
      options: Parameters<(typeof client.api.v1)['contacts.delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ContactsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['contacts.delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ContactsDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['contacts.delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['contacts.delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['contacts.delete']['post']>[0]
            options: Parameters<(typeof client.api.v1)['contacts.delete']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ContactsDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1ContactsFavoriteMutationKey() {
  return ['api', '/api/v1/contacts.favorite', 'POST'] as const
}

export function getPostApiV1ContactsFavoriteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['contacts.favorite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['contacts.favorite']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1)['contacts.favorite']['post']>[0]
      options: Parameters<(typeof client.api.v1)['contacts.favorite']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ContactsFavoriteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['contacts.favorite'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ContactsFavorite<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['contacts.favorite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['contacts.favorite']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1)['contacts.favorite']['post']>[0]
            options: Parameters<(typeof client.api.v1)['contacts.favorite']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ContactsFavoriteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAvatarContactContactIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.avatar.contact>[0]>,
  options?: Parameters<ReturnType<typeof client.avatar.contact>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['avatar', '/avatar/contact/{contactId}', toValue(params), keyArgs] as const
}

export function getAvatarContactContactIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.avatar.contact>[0]>,
  options?: Parameters<ReturnType<typeof client.avatar.contact>['get']>[0],
) {
  return {
    queryKey: computed(() => getAvatarContactContactIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.avatar
        .contact(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAvatarContactContactId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.avatar.contact>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.avatar.contact>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.avatar.contact>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.avatar.contact>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.avatar.contact>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAvatarContactContactIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.avatar.contact>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAvatarContactContactIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.avatar
          .contact(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiAppsPublicAppIdIncomingMutationKey() {
  return ['api', '/api/apps/public/{app-id}/incoming', 'POST'] as const
}

export function getPostApiAppsPublicAppIdIncomingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.apps.public>['incoming']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.apps.public>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.apps.public>['incoming']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.apps.public>['incoming']['post']>[0]
      options: Parameters<ReturnType<typeof client.api.apps.public>['incoming']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAppsPublicAppIdIncomingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.apps
        .public(toValue(params))
        .incoming.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAppsPublicAppIdIncoming<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.apps.public>['incoming']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.apps.public>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.apps.public>['incoming']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.apps.public>['incoming']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.apps.public>['incoming']['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAppsPublicAppIdIncomingMutationOptions<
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

export function getPostApiV1VideoConferenceJitsiUpdateTimeoutMutationKey() {
  return ['api', '/api/v1/video-conference/jitsi.update-timeout', 'POST'] as const
}

export function getPostApiV1VideoConferenceJitsiUpdateTimeoutMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['video-conference']['jitsi.update-timeout']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1)['video-conference']['jitsi.update-timeout']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.api.v1)['video-conference']['jitsi.update-timeout']['post']
      >[0]
      options: Parameters<
        (typeof client.api.v1)['video-conference']['jitsi.update-timeout']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1VideoConferenceJitsiUpdateTimeoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1['video-conference']['jitsi.update-timeout'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1VideoConferenceJitsiUpdateTimeout<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['video-conference']['jitsi.update-timeout']['post']>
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
              ReturnType<(typeof client.api.v1)['video-conference']['jitsi.update-timeout']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.api.v1)['video-conference']['jitsi.update-timeout']['post']
            >[0]
            options: Parameters<
              (typeof client.api.v1)['video-conference']['jitsi.update-timeout']['post']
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
  const mutationDefaults = getPostApiV1VideoConferenceJitsiUpdateTimeoutMutationOptions<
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

export function getPostApiAppsPublicAppIdTemplateMessageMutationKey() {
  return ['api', '/api/apps/public/{appId}/templateMessage', 'POST'] as const
}

export function getPostApiAppsPublicAppIdTemplateMessageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.apps.public>['templateMessage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.apps.public>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.apps.public>['templateMessage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.apps.public>['templateMessage']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.apps.public>['templateMessage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAppsPublicAppIdTemplateMessageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.apps
        .public(toValue(params))
        .templateMessage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAppsPublicAppIdTemplateMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.apps.public>['templateMessage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.apps.public>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.apps.public>['templateMessage']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.apps.public>['templateMessage']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.apps.public>['templateMessage']['post']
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
  const mutationDefaults = getPostApiAppsPublicAppIdTemplateMessageMutationOptions<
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
