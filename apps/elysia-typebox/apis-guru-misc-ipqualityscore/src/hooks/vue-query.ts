import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getJsonKey() {
  return ['json'] as const
}

export function getJsonEmailYOURAPIKEYHEREUSEREMAILHEREQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.json.email>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.json.email>>[0]>,
) {
  return [
    'json',
    '/json/email/{YOUR_API_KEY_HERE}/{USER_EMAIL_HERE}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getJsonEmailYOURAPIKEYHEREUSEREMAILHEREQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.json.email>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.json.email>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.json.email>>['get']>[0],
) {
  return {
    queryKey: computed(() => getJsonEmailYOURAPIKEYHEREUSEREMAILHEREQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.json
        .email(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useJsonEmailYOURAPIKEYHEREUSEREMAILHERE<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.email>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.email>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.json.email>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.json.email>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.email>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.email>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getJsonEmailYOURAPIKEYHEREUSEREMAILHEREQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.json.email>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getJsonEmailYOURAPIKEYHEREUSEREMAILHEREQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.json
          .email(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getJsonPhoneYOURAPIKEYHEREUSERPHONEHEREQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.json.phone>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.json.phone>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.json.phone>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'json',
    '/json/phone/{YOUR_API_KEY_HERE}/{USER_PHONE_HERE}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getJsonPhoneYOURAPIKEYHEREUSERPHONEHEREQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.json.phone>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.json.phone>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.json.phone>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getJsonPhoneYOURAPIKEYHEREUSERPHONEHEREQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.json
        .phone(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useJsonPhoneYOURAPIKEYHEREUSERPHONEHERE<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.phone>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.phone>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.json.phone>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.json.phone>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.phone>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.phone>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getJsonPhoneYOURAPIKEYHEREUSERPHONEHEREQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.json.phone>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getJsonPhoneYOURAPIKEYHEREUSERPHONEHEREQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.json
          .phone(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getJsonUrlYOURAPIKEYHEREURLHEREQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.json.url>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.json.url>>[0]>,
) {
  return [
    'json',
    '/json/url/{YOUR_API_KEY_HERE}/{URL_HERE}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getJsonUrlYOURAPIKEYHEREURLHEREQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.json.url>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.json.url>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.json.url>>['get']>[0],
) {
  return {
    queryKey: computed(() => getJsonUrlYOURAPIKEYHEREURLHEREQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.json
        .url(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useJsonUrlYOURAPIKEYHEREURLHERE<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.url>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.url>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.json.url>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.json.url>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.url>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.url>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getJsonUrlYOURAPIKEYHEREURLHEREQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.json.url>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getJsonUrlYOURAPIKEYHEREURLHEREQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.json
          .url(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
