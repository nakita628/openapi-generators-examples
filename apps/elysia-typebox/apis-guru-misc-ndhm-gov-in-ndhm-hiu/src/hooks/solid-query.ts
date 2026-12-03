import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getV05Key() {
  return ['v0.5'] as const
}

export function getV05WellKnownOpenidConfigurationQueryKey() {
  return ['v0.5', '/v0.5/.well-known/openid-configuration'] as const
}

export function getV05WellKnownOpenidConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['v0.5']['.well-known']['openid-configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['v0.5']['.well-known']['openid-configuration']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client)['v0.5']['.well-known']['openid-configuration']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['.well-known']['openid-configuration']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV05WellKnownOpenidConfigurationQueryKey>
  >({
    queryKey: getV05WellKnownOpenidConfigurationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['v0.5']['.well-known']['openid-configuration'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV05WellKnownOpenidConfiguration<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['v0.5']['.well-known']['openid-configuration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['v0.5']['.well-known']['openid-configuration']['get']>
    >['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['v0.5']['.well-known']['openid-configuration']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV05WellKnownOpenidConfigurationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['v0.5']['.well-known']['openid-configuration']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV05WellKnownOpenidConfigurationQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV05CertsQueryKey() {
  return ['v0.5', '/v0.5/certs'] as const
}

export function getV05CertsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['v0.5']['certs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['v0.5']['certs']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['v0.5']['certs']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['v0.5']['certs']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV05CertsQueryKey>
  >({
    queryKey: getV05CertsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['v0.5'].certs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV05Certs<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['v0.5']['certs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['v0.5']['certs']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['v0.5']['certs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV05CertsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['v0.5']['certs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV05CertsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostV05ConsentRequestsInitMutationKey() {
  return ['v0.5', '/v0.5/consent-requests/init', 'POST'] as const
}

export function getPostV05ConsentRequestsInitMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['consent-requests']['init']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['consent-requests']['init']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['v0.5']['consent-requests']['init']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['consent-requests']['init']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV05ConsentRequestsInitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v0.5']['consent-requests'].init.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV05ConsentRequestsInit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['consent-requests']['init']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['v0.5']['consent-requests']['init']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['v0.5']['consent-requests']['init']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['consent-requests']['init']['post']>[1]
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
    const mutationDefaults = getPostV05ConsentRequestsInitMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV05ConsentRequestsOnInitMutationKey() {
  return ['v0.5', '/v0.5/consent-requests/on-init', 'POST'] as const
}

export function getPostV05ConsentRequestsOnInitMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['consent-requests']['on-init']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['consent-requests']['on-init']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['v0.5']['consent-requests']['on-init']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['consent-requests']['on-init']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV05ConsentRequestsOnInitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v0.5']['consent-requests']['on-init'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV05ConsentRequestsOnInit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['consent-requests']['on-init']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['v0.5']['consent-requests']['on-init']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['v0.5']['consent-requests']['on-init']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['consent-requests']['on-init']['post']>[1]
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
    const mutationDefaults = getPostV05ConsentRequestsOnInitMutationOptions<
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

export function getPostV05ConsentRequestsOnStatusMutationKey() {
  return ['v0.5', '/v0.5/consent-requests/on-status', 'POST'] as const
}

export function getPostV05ConsentRequestsOnStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['consent-requests']['on-status']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['consent-requests']['on-status']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['v0.5']['consent-requests']['on-status']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['consent-requests']['on-status']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV05ConsentRequestsOnStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v0.5']['consent-requests']['on-status'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV05ConsentRequestsOnStatus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['consent-requests']['on-status']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['v0.5']['consent-requests']['on-status']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['v0.5']['consent-requests']['on-status']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['consent-requests']['on-status']['post']>[1]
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
    const mutationDefaults = getPostV05ConsentRequestsOnStatusMutationOptions<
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

export function getPostV05ConsentRequestsStatusMutationKey() {
  return ['v0.5', '/v0.5/consent-requests/status', 'POST'] as const
}

export function getPostV05ConsentRequestsStatusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['consent-requests']['status']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['consent-requests']['status']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['v0.5']['consent-requests']['status']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['consent-requests']['status']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV05ConsentRequestsStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v0.5']['consent-requests'].status.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV05ConsentRequestsStatus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['consent-requests']['status']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['v0.5']['consent-requests']['status']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['v0.5']['consent-requests']['status']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['consent-requests']['status']['post']>[1]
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
    const mutationDefaults = getPostV05ConsentRequestsStatusMutationOptions<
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

export function getPostV05ConsentsFetchMutationKey() {
  return ['v0.5', '/v0.5/consents/fetch', 'POST'] as const
}

export function getPostV05ConsentsFetchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['consents']['fetch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['consents']['fetch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['v0.5']['consents']['fetch']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['consents']['fetch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV05ConsentsFetchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v0.5'].consents.fetch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV05ConsentsFetch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['consents']['fetch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['v0.5']['consents']['fetch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['v0.5']['consents']['fetch']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['consents']['fetch']['post']>[1]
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
    const mutationDefaults = getPostV05ConsentsFetchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV05ConsentsHiuNotifyMutationKey() {
  return ['v0.5', '/v0.5/consents/hiu/notify', 'POST'] as const
}

export function getPostV05ConsentsHiuNotifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['consents']['hiu']['notify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['consents']['hiu']['notify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['v0.5']['consents']['hiu']['notify']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['consents']['hiu']['notify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV05ConsentsHiuNotifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v0.5'].consents.hiu.notify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV05ConsentsHiuNotify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['consents']['hiu']['notify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['v0.5']['consents']['hiu']['notify']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['v0.5']['consents']['hiu']['notify']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['consents']['hiu']['notify']['post']>[1]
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
    const mutationDefaults = getPostV05ConsentsHiuNotifyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV05ConsentsHiuOnNotifyMutationKey() {
  return ['v0.5', '/v0.5/consents/hiu/on-notify', 'POST'] as const
}

export function getPostV05ConsentsHiuOnNotifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['consents']['hiu']['on-notify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['consents']['hiu']['on-notify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['v0.5']['consents']['hiu']['on-notify']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['consents']['hiu']['on-notify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV05ConsentsHiuOnNotifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v0.5'].consents.hiu['on-notify'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV05ConsentsHiuOnNotify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['consents']['hiu']['on-notify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['v0.5']['consents']['hiu']['on-notify']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['v0.5']['consents']['hiu']['on-notify']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['consents']['hiu']['on-notify']['post']>[1]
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
    const mutationDefaults = getPostV05ConsentsHiuOnNotifyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV05ConsentsOnFetchMutationKey() {
  return ['v0.5', '/v0.5/consents/on-fetch', 'POST'] as const
}

export function getPostV05ConsentsOnFetchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['consents']['on-fetch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['consents']['on-fetch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['v0.5']['consents']['on-fetch']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['consents']['on-fetch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV05ConsentsOnFetchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v0.5'].consents['on-fetch'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV05ConsentsOnFetch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['consents']['on-fetch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['v0.5']['consents']['on-fetch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['v0.5']['consents']['on-fetch']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['consents']['on-fetch']['post']>[1]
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
    const mutationDefaults = getPostV05ConsentsOnFetchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV05HealthInformationCmRequestMutationKey() {
  return ['v0.5', '/v0.5/health-information/cm/request', 'POST'] as const
}

export function getPostV05HealthInformationCmRequestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['v0.5']['health-information']['cm']['request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['health-information']['cm']['request']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['v0.5']['health-information']['cm']['request']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['health-information']['cm']['request']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV05HealthInformationCmRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v0.5']['health-information'].cm.request.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV05HealthInformationCmRequest<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['v0.5']['health-information']['cm']['request']['post']>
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
              ReturnType<(typeof client)['v0.5']['health-information']['cm']['request']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['v0.5']['health-information']['cm']['request']['post']
            >[0]
            options: Parameters<
              (typeof client)['v0.5']['health-information']['cm']['request']['post']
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
    const mutationDefaults = getPostV05HealthInformationCmRequestMutationOptions<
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

export function getPostV05HealthInformationHiuOnRequestMutationKey() {
  return ['v0.5', '/v0.5/health-information/hiu/on-request', 'POST'] as const
}

export function getPostV05HealthInformationHiuOnRequestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['v0.5']['health-information']['hiu']['on-request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['v0.5']['health-information']['hiu']['on-request']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['v0.5']['health-information']['hiu']['on-request']['post']
      >[0]
      options: Parameters<
        (typeof client)['v0.5']['health-information']['hiu']['on-request']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV05HealthInformationHiuOnRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v0.5']['health-information'].hiu['on-request'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV05HealthInformationHiuOnRequest<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['v0.5']['health-information']['hiu']['on-request']['post']>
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
              ReturnType<(typeof client)['v0.5']['health-information']['hiu']['on-request']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['v0.5']['health-information']['hiu']['on-request']['post']
            >[0]
            options: Parameters<
              (typeof client)['v0.5']['health-information']['hiu']['on-request']['post']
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
    const mutationDefaults = getPostV05HealthInformationHiuOnRequestMutationOptions<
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

export function getPostV05HealthInformationNotifyMutationKey() {
  return ['v0.5', '/v0.5/health-information/notify', 'POST'] as const
}

export function getPostV05HealthInformationNotifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['health-information']['notify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['health-information']['notify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['v0.5']['health-information']['notify']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['health-information']['notify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV05HealthInformationNotifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v0.5']['health-information'].notify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV05HealthInformationNotify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['health-information']['notify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['v0.5']['health-information']['notify']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['v0.5']['health-information']['notify']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['health-information']['notify']['post']>[1]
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
    const mutationDefaults = getPostV05HealthInformationNotifyMutationOptions<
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

export function getPostV05HealthInformationTransferMutationKey() {
  return ['v0.5', '/v0.5/health-information/transfer', 'POST'] as const
}

export function getPostV05HealthInformationTransferMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['health-information']['transfer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['health-information']['transfer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['v0.5']['health-information']['transfer']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['health-information']['transfer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV05HealthInformationTransferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v0.5']['health-information'].transfer.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV05HealthInformationTransfer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['health-information']['transfer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['v0.5']['health-information']['transfer']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['v0.5']['health-information']['transfer']['post']>[0]
            options: Parameters<
              (typeof client)['v0.5']['health-information']['transfer']['post']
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
    const mutationDefaults = getPostV05HealthInformationTransferMutationOptions<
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

export function getV05HeartbeatQueryKey() {
  return ['v0.5', '/v0.5/heartbeat'] as const
}

export function getV05HeartbeatQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['v0.5']['heartbeat']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['v0.5']['heartbeat']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['v0.5']['heartbeat']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['heartbeat']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV05HeartbeatQueryKey>
  >({
    queryKey: getV05HeartbeatQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['v0.5'].heartbeat.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV05Heartbeat<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['v0.5']['heartbeat']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['v0.5']['heartbeat']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['v0.5']['heartbeat']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV05HeartbeatQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['v0.5']['heartbeat']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV05HeartbeatQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostV05PatientsFindMutationKey() {
  return ['v0.5', '/v0.5/patients/find', 'POST'] as const
}

export function getPostV05PatientsFindMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['patients']['find']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['patients']['find']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['v0.5']['patients']['find']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['patients']['find']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV05PatientsFindMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v0.5'].patients.find.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV05PatientsFind<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['patients']['find']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['v0.5']['patients']['find']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['v0.5']['patients']['find']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['patients']['find']['post']>[1]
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
    const mutationDefaults = getPostV05PatientsFindMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV05PatientsOnFindMutationKey() {
  return ['v0.5', '/v0.5/patients/on-find', 'POST'] as const
}

export function getPostV05PatientsOnFindMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['patients']['on-find']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['patients']['on-find']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['v0.5']['patients']['on-find']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['patients']['on-find']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV05PatientsOnFindMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v0.5'].patients['on-find'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV05PatientsOnFind<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['patients']['on-find']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['v0.5']['patients']['on-find']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['v0.5']['patients']['on-find']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['patients']['on-find']['post']>[1]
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
    const mutationDefaults = getPostV05PatientsOnFindMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV05SessionsMutationKey() {
  return ['v0.5', '/v0.5/sessions', 'POST'] as const
}

export function getPostV05SessionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['v0.5']['sessions']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['sessions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['v0.5']['sessions']['post']>[0]
      options?: Parameters<(typeof client)['v0.5']['sessions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV05SessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v0.5'].sessions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV05Sessions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['v0.5']['sessions']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['v0.5']['sessions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['v0.5']['sessions']['post']>[0]
            options?: Parameters<(typeof client)['v0.5']['sessions']['post']>[1]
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
    const mutationDefaults = getPostV05SessionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV05SubscriptionRequestsCmInitMutationKey() {
  return ['v0.5', '/v0.5/subscription-requests/cm/init', 'POST'] as const
}

export function getPostV05SubscriptionRequestsCmInitMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['v0.5']['subscription-requests']['cm']['init']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['subscription-requests']['cm']['init']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['v0.5']['subscription-requests']['cm']['init']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['subscription-requests']['cm']['init']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV05SubscriptionRequestsCmInitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v0.5']['subscription-requests'].cm.init.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV05SubscriptionRequestsCmInit<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['v0.5']['subscription-requests']['cm']['init']['post']>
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
              ReturnType<(typeof client)['v0.5']['subscription-requests']['cm']['init']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['v0.5']['subscription-requests']['cm']['init']['post']
            >[0]
            options: Parameters<
              (typeof client)['v0.5']['subscription-requests']['cm']['init']['post']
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
    const mutationDefaults = getPostV05SubscriptionRequestsCmInitMutationOptions<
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

export function getPostV05SubscriptionRequestsHiuNotifyMutationKey() {
  return ['v0.5', '/v0.5/subscription-requests/hiu/notify', 'POST'] as const
}

export function getPostV05SubscriptionRequestsHiuNotifyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['v0.5']['subscription-requests']['hiu']['notify']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['v0.5']['subscription-requests']['hiu']['notify']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['v0.5']['subscription-requests']['hiu']['notify']['post']>[0]
      options: Parameters<
        (typeof client)['v0.5']['subscription-requests']['hiu']['notify']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV05SubscriptionRequestsHiuNotifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v0.5']['subscription-requests'].hiu.notify.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV05SubscriptionRequestsHiuNotify<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['v0.5']['subscription-requests']['hiu']['notify']['post']>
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
              ReturnType<(typeof client)['v0.5']['subscription-requests']['hiu']['notify']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['v0.5']['subscription-requests']['hiu']['notify']['post']
            >[0]
            options: Parameters<
              (typeof client)['v0.5']['subscription-requests']['hiu']['notify']['post']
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
    const mutationDefaults = getPostV05SubscriptionRequestsHiuNotifyMutationOptions<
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

export function getPostV05SubscriptionRequestsHiuOnInitMutationKey() {
  return ['v0.5', '/v0.5/subscription-requests/hiu/on-init', 'POST'] as const
}

export function getPostV05SubscriptionRequestsHiuOnInitMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['v0.5']['subscription-requests']['hiu']['on-init']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['v0.5']['subscription-requests']['hiu']['on-init']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['v0.5']['subscription-requests']['hiu']['on-init']['post']
      >[0]
      options: Parameters<
        (typeof client)['v0.5']['subscription-requests']['hiu']['on-init']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV05SubscriptionRequestsHiuOnInitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v0.5']['subscription-requests'].hiu['on-init'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV05SubscriptionRequestsHiuOnInit<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['v0.5']['subscription-requests']['hiu']['on-init']['post']>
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
              ReturnType<(typeof client)['v0.5']['subscription-requests']['hiu']['on-init']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['v0.5']['subscription-requests']['hiu']['on-init']['post']
            >[0]
            options: Parameters<
              (typeof client)['v0.5']['subscription-requests']['hiu']['on-init']['post']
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
    const mutationDefaults = getPostV05SubscriptionRequestsHiuOnInitMutationOptions<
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

export function getPostV05SubscriptionRequestsHiuOnNotifyMutationKey() {
  return ['v0.5', '/v0.5/subscription-requests/hiu/on-notify', 'POST'] as const
}

export function getPostV05SubscriptionRequestsHiuOnNotifyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['v0.5']['subscription-requests']['hiu']['on-notify']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['v0.5']['subscription-requests']['hiu']['on-notify']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['v0.5']['subscription-requests']['hiu']['on-notify']['post']
      >[0]
      options: Parameters<
        (typeof client)['v0.5']['subscription-requests']['hiu']['on-notify']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV05SubscriptionRequestsHiuOnNotifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v0.5']['subscription-requests'].hiu['on-notify'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV05SubscriptionRequestsHiuOnNotify<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['v0.5']['subscription-requests']['hiu']['on-notify']['post']>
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
                (typeof client)['v0.5']['subscription-requests']['hiu']['on-notify']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['v0.5']['subscription-requests']['hiu']['on-notify']['post']
            >[0]
            options: Parameters<
              (typeof client)['v0.5']['subscription-requests']['hiu']['on-notify']['post']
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
    const mutationDefaults = getPostV05SubscriptionRequestsHiuOnNotifyMutationOptions<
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

export function getPostV05SubscriptionsHiuNotifyMutationKey() {
  return ['v0.5', '/v0.5/subscriptions/hiu/notify', 'POST'] as const
}

export function getPostV05SubscriptionsHiuNotifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['subscriptions']['hiu']['notify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['subscriptions']['hiu']['notify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['v0.5']['subscriptions']['hiu']['notify']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['subscriptions']['hiu']['notify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV05SubscriptionsHiuNotifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v0.5'].subscriptions.hiu.notify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV05SubscriptionsHiuNotify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['subscriptions']['hiu']['notify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['v0.5']['subscriptions']['hiu']['notify']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['v0.5']['subscriptions']['hiu']['notify']['post']>[0]
            options: Parameters<
              (typeof client)['v0.5']['subscriptions']['hiu']['notify']['post']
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
    const mutationDefaults = getPostV05SubscriptionsHiuNotifyMutationOptions<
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

export function getPostV05SubscriptionsHiuOnNotifyMutationKey() {
  return ['v0.5', '/v0.5/subscriptions/hiu/on-notify', 'POST'] as const
}

export function getPostV05SubscriptionsHiuOnNotifyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['v0.5']['subscriptions']['hiu']['on-notify']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['subscriptions']['hiu']['on-notify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['v0.5']['subscriptions']['hiu']['on-notify']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['subscriptions']['hiu']['on-notify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV05SubscriptionsHiuOnNotifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v0.5'].subscriptions.hiu['on-notify'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV05SubscriptionsHiuOnNotify<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['v0.5']['subscriptions']['hiu']['on-notify']['post']>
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
              ReturnType<(typeof client)['v0.5']['subscriptions']['hiu']['on-notify']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['v0.5']['subscriptions']['hiu']['on-notify']['post']
            >[0]
            options: Parameters<
              (typeof client)['v0.5']['subscriptions']['hiu']['on-notify']['post']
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
    const mutationDefaults = getPostV05SubscriptionsHiuOnNotifyMutationOptions<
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

export function getPostV05UsersAuthConfirmMutationKey() {
  return ['v0.5', '/v0.5/users/auth/confirm', 'POST'] as const
}

export function getPostV05UsersAuthConfirmMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['confirm']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['confirm']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['v0.5']['users']['auth']['confirm']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['users']['auth']['confirm']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV05UsersAuthConfirmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v0.5'].users.auth.confirm.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV05UsersAuthConfirm<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['confirm']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['confirm']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['v0.5']['users']['auth']['confirm']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['users']['auth']['confirm']['post']>[1]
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
    const mutationDefaults = getPostV05UsersAuthConfirmMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV05UsersAuthFetchModesMutationKey() {
  return ['v0.5', '/v0.5/users/auth/fetch-modes', 'POST'] as const
}

export function getPostV05UsersAuthFetchModesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['fetch-modes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['fetch-modes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['v0.5']['users']['auth']['fetch-modes']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['users']['auth']['fetch-modes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV05UsersAuthFetchModesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v0.5'].users.auth['fetch-modes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV05UsersAuthFetchModes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['fetch-modes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['fetch-modes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['v0.5']['users']['auth']['fetch-modes']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['users']['auth']['fetch-modes']['post']>[1]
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
    const mutationDefaults = getPostV05UsersAuthFetchModesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV05UsersAuthInitMutationKey() {
  return ['v0.5', '/v0.5/users/auth/init', 'POST'] as const
}

export function getPostV05UsersAuthInitMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['init']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['init']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['v0.5']['users']['auth']['init']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['users']['auth']['init']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV05UsersAuthInitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v0.5'].users.auth.init.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV05UsersAuthInit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['init']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['init']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['v0.5']['users']['auth']['init']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['users']['auth']['init']['post']>[1]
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
    const mutationDefaults = getPostV05UsersAuthInitMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV05UsersAuthNotifyMutationKey() {
  return ['v0.5', '/v0.5/users/auth/notify', 'POST'] as const
}

export function getPostV05UsersAuthNotifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['notify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['notify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['v0.5']['users']['auth']['notify']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['users']['auth']['notify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV05UsersAuthNotifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v0.5'].users.auth.notify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV05UsersAuthNotify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['notify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['notify']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['v0.5']['users']['auth']['notify']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['users']['auth']['notify']['post']>[1]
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
    const mutationDefaults = getPostV05UsersAuthNotifyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV05UsersAuthOnConfirmMutationKey() {
  return ['v0.5', '/v0.5/users/auth/on-confirm', 'POST'] as const
}

export function getPostV05UsersAuthOnConfirmMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['on-confirm']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['on-confirm']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['v0.5']['users']['auth']['on-confirm']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['users']['auth']['on-confirm']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV05UsersAuthOnConfirmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v0.5'].users.auth['on-confirm'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV05UsersAuthOnConfirm<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['on-confirm']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['on-confirm']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['v0.5']['users']['auth']['on-confirm']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['users']['auth']['on-confirm']['post']>[1]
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
    const mutationDefaults = getPostV05UsersAuthOnConfirmMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV05UsersAuthOnFetchModesMutationKey() {
  return ['v0.5', '/v0.5/users/auth/on-fetch-modes', 'POST'] as const
}

export function getPostV05UsersAuthOnFetchModesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['v0.5']['users']['auth']['on-fetch-modes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['on-fetch-modes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['v0.5']['users']['auth']['on-fetch-modes']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['users']['auth']['on-fetch-modes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV05UsersAuthOnFetchModesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v0.5'].users.auth['on-fetch-modes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV05UsersAuthOnFetchModes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['v0.5']['users']['auth']['on-fetch-modes']['post']>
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
            Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['on-fetch-modes']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['v0.5']['users']['auth']['on-fetch-modes']['post']>[0]
            options: Parameters<
              (typeof client)['v0.5']['users']['auth']['on-fetch-modes']['post']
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
    const mutationDefaults = getPostV05UsersAuthOnFetchModesMutationOptions<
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

export function getPostV05UsersAuthOnInitMutationKey() {
  return ['v0.5', '/v0.5/users/auth/on-init', 'POST'] as const
}

export function getPostV05UsersAuthOnInitMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['on-init']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['on-init']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['v0.5']['users']['auth']['on-init']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['users']['auth']['on-init']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV05UsersAuthOnInitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v0.5'].users.auth['on-init'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV05UsersAuthOnInit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['on-init']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['on-init']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['v0.5']['users']['auth']['on-init']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['users']['auth']['on-init']['post']>[1]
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
    const mutationDefaults = getPostV05UsersAuthOnInitMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV05UsersAuthOnNotifyMutationKey() {
  return ['v0.5', '/v0.5/users/auth/on-notify', 'POST'] as const
}

export function getPostV05UsersAuthOnNotifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['on-notify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['on-notify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['v0.5']['users']['auth']['on-notify']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['users']['auth']['on-notify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV05UsersAuthOnNotifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v0.5'].users.auth['on-notify'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV05UsersAuthOnNotify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['on-notify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['v0.5']['users']['auth']['on-notify']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['v0.5']['users']['auth']['on-notify']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['users']['auth']['on-notify']['post']>[1]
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
    const mutationDefaults = getPostV05UsersAuthOnNotifyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
