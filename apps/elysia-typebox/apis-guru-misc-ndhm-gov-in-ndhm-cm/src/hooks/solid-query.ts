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

export function getPostV05CareContextsOnDiscoverMutationKey() {
  return ['v0.5', '/v0.5/care-contexts/on-discover', 'POST'] as const
}

export function getPostV05CareContextsOnDiscoverMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['care-contexts']['on-discover']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['care-contexts']['on-discover']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['v0.5']['care-contexts']['on-discover']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['care-contexts']['on-discover']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV05CareContextsOnDiscoverMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v0.5']['care-contexts']['on-discover'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV05CareContextsOnDiscover<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['care-contexts']['on-discover']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['v0.5']['care-contexts']['on-discover']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['v0.5']['care-contexts']['on-discover']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['care-contexts']['on-discover']['post']>[1]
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
    const mutationDefaults = getPostV05CareContextsOnDiscoverMutationOptions<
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

export function getPostV05ConsentsHipOnNotifyMutationKey() {
  return ['v0.5', '/v0.5/consents/hip/on-notify', 'POST'] as const
}

export function getPostV05ConsentsHipOnNotifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['consents']['hip']['on-notify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['consents']['hip']['on-notify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['v0.5']['consents']['hip']['on-notify']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['consents']['hip']['on-notify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV05ConsentsHipOnNotifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v0.5'].consents.hip['on-notify'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV05ConsentsHipOnNotify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['consents']['hip']['on-notify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['v0.5']['consents']['hip']['on-notify']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['v0.5']['consents']['hip']['on-notify']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['consents']['hip']['on-notify']['post']>[1]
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
    const mutationDefaults = getPostV05ConsentsHipOnNotifyMutationOptions<TError, TOnMutateResult>()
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

export function getPostV05HealthInformationOnRequestMutationKey() {
  return ['v0.5', '/v0.5/health-information/on-request', 'POST'] as const
}

export function getPostV05HealthInformationOnRequestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['v0.5']['health-information']['on-request']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['health-information']['on-request']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['v0.5']['health-information']['on-request']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['health-information']['on-request']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV05HealthInformationOnRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v0.5']['health-information']['on-request'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostV05HealthInformationOnRequest<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['v0.5']['health-information']['on-request']['post']>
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
              ReturnType<(typeof client)['v0.5']['health-information']['on-request']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['v0.5']['health-information']['on-request']['post']>[0]
            options: Parameters<
              (typeof client)['v0.5']['health-information']['on-request']['post']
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
    const mutationDefaults = getPostV05HealthInformationOnRequestMutationOptions<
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

export function getPostV05HealthInformationRequestMutationKey() {
  return ['v0.5', '/v0.5/health-information/request', 'POST'] as const
}

export function getPostV05HealthInformationRequestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['health-information']['request']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['health-information']['request']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['v0.5']['health-information']['request']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['health-information']['request']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV05HealthInformationRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v0.5']['health-information'].request.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV05HealthInformationRequest<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['health-information']['request']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['v0.5']['health-information']['request']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['v0.5']['health-information']['request']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['health-information']['request']['post']>[1]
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
    const mutationDefaults = getPostV05HealthInformationRequestMutationOptions<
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

export function getPostV05LinksLinkAddContextsMutationKey() {
  return ['v0.5', '/v0.5/links/link/add-contexts', 'POST'] as const
}

export function getPostV05LinksLinkAddContextsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['links']['link']['add-contexts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['links']['link']['add-contexts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['v0.5']['links']['link']['add-contexts']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['links']['link']['add-contexts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV05LinksLinkAddContextsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v0.5'].links.link['add-contexts'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV05LinksLinkAddContexts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['links']['link']['add-contexts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['v0.5']['links']['link']['add-contexts']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['v0.5']['links']['link']['add-contexts']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['links']['link']['add-contexts']['post']>[1]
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
    const mutationDefaults = getPostV05LinksLinkAddContextsMutationOptions<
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

export function getPostV05LinksLinkOnConfirmMutationKey() {
  return ['v0.5', '/v0.5/links/link/on-confirm', 'POST'] as const
}

export function getPostV05LinksLinkOnConfirmMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['links']['link']['on-confirm']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['links']['link']['on-confirm']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['v0.5']['links']['link']['on-confirm']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['links']['link']['on-confirm']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV05LinksLinkOnConfirmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v0.5'].links.link['on-confirm'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV05LinksLinkOnConfirm<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['links']['link']['on-confirm']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['v0.5']['links']['link']['on-confirm']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['v0.5']['links']['link']['on-confirm']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['links']['link']['on-confirm']['post']>[1]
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
    const mutationDefaults = getPostV05LinksLinkOnConfirmMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV05LinksLinkOnInitMutationKey() {
  return ['v0.5', '/v0.5/links/link/on-init', 'POST'] as const
}

export function getPostV05LinksLinkOnInitMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['links']['link']['on-init']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['links']['link']['on-init']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['v0.5']['links']['link']['on-init']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['links']['link']['on-init']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV05LinksLinkOnInitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v0.5'].links.link['on-init'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV05LinksLinkOnInit<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v0.5']['links']['link']['on-init']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['v0.5']['links']['link']['on-init']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['v0.5']['links']['link']['on-init']['post']>[0]
            options: Parameters<(typeof client)['v0.5']['links']['link']['on-init']['post']>[1]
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
    const mutationDefaults = getPostV05LinksLinkOnInitMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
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

export function getPostV05PatientsProfileOnShareMutationKey() {
  return ['v0.5', '/v0.5/patients/profile/on-share', 'POST'] as const
}

export function getPostV05PatientsProfileOnShareMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['v0.5']['patients']['profile']['on-share']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v0.5']['patients']['profile']['on-share']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['v0.5']['patients']['profile']['on-share']['post']>[0]
      options: Parameters<(typeof client)['v0.5']['patients']['profile']['on-share']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV05PatientsProfileOnShareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v0.5'].patients.profile['on-share'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV05PatientsProfileOnShare<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['v0.5']['patients']['profile']['on-share']['post']>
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
            Awaited<ReturnType<(typeof client)['v0.5']['patients']['profile']['on-share']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['v0.5']['patients']['profile']['on-share']['post']>[0]
            options: Parameters<
              (typeof client)['v0.5']['patients']['profile']['on-share']['post']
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
    const mutationDefaults = getPostV05PatientsProfileOnShareMutationOptions<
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
