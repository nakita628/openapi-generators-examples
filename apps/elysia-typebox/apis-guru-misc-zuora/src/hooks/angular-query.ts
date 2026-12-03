import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getChargeMetricsKey() {
  return ['charge-metrics'] as const
}

export function getEventsKey() {
  return ['events'] as const
}

export function getNotificationsKey() {
  return ['notifications'] as const
}

export function getOauthKey() {
  return ['oauth'] as const
}

export function getObjectsKey() {
  return ['objects'] as const
}

export function getQueryKey() {
  return ['query'] as const
}

export function getSettingsKey() {
  return ['settings'] as const
}

export function getV1Key() {
  return ['v1'] as const
}

export function getWorkflowsKey() {
  return ['workflows'] as const
}

export function getChargeMetricsDataChargeMetricsQueryKey(
  options: Parameters<(typeof client)['charge-metrics']['data']['charge-metrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['charge-metrics', '/charge-metrics/data/charge-metrics', keyArgs] as const
}

export function getChargeMetricsDataChargeMetricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['charge-metrics']['data']['charge-metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['charge-metrics']['data']['charge-metrics']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['charge-metrics']['data']['charge-metrics']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['charge-metrics']['data']['charge-metrics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChargeMetricsDataChargeMetricsQueryKey>
  >({
    queryKey: getChargeMetricsDataChargeMetricsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['charge-metrics'].data['charge-metrics'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectChargeMetricsDataChargeMetrics<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['charge-metrics']['data']['charge-metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['charge-metrics']['data']['charge-metrics']['get']>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['charge-metrics']['data']['charge-metrics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChargeMetricsDataChargeMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['charge-metrics']['data']['charge-metrics']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getChargeMetricsDataChargeMetricsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getChargeMetricsDataChargeMetricsDiscountAllocationDetailQueryKey(
  options: Parameters<
    (typeof client)['charge-metrics']['data']['charge-metrics-discount-allocation-detail']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'charge-metrics',
    '/charge-metrics/data/charge-metrics-discount-allocation-detail',
    keyArgs,
  ] as const
}

export function getChargeMetricsDataChargeMetricsDiscountAllocationDetailQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['charge-metrics']['data']['charge-metrics-discount-allocation-detail']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['charge-metrics']['data']['charge-metrics-discount-allocation-detail']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client)['charge-metrics']['data']['charge-metrics-discount-allocation-detail']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['charge-metrics']['data']['charge-metrics-discount-allocation-detail']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getChargeMetricsDataChargeMetricsDiscountAllocationDetailQueryKey>
  >({
    queryKey: getChargeMetricsDataChargeMetricsDiscountAllocationDetailQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['charge-metrics'].data[
        'charge-metrics-discount-allocation-detail'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectChargeMetricsDataChargeMetricsDiscountAllocationDetail<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['charge-metrics']['data']['charge-metrics-discount-allocation-detail']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['charge-metrics']['data']['charge-metrics-discount-allocation-detail']['get']
      >
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['charge-metrics']['data']['charge-metrics-discount-allocation-detail']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getChargeMetricsDataChargeMetricsDiscountAllocationDetailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['charge-metrics']['data']['charge-metrics-discount-allocation-detail']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getChargeMetricsDataChargeMetricsDiscountAllocationDetailQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getEventsEventTriggersQueryKey(
  options: Parameters<(typeof client.events)['event-triggers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/event-triggers', keyArgs] as const
}

export function getEventsEventTriggersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.events)['event-triggers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.events)['event-triggers']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.events)['event-triggers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.events)['event-triggers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventsEventTriggersQueryKey>
  >({
    queryKey: getEventsEventTriggersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events['event-triggers'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEventsEventTriggers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.events)['event-triggers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.events)['event-triggers']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.events)['event-triggers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsEventTriggersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.events)['event-triggers']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getEventsEventTriggersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostEventsEventTriggersMutationKey() {
  return ['events', '/events/event-triggers', 'POST'] as const
}

export function getPostEventsEventTriggersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.events)['event-triggers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.events)['event-triggers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.events)['event-triggers']['post']>[0]
      options: Parameters<(typeof client.events)['event-triggers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEventsEventTriggersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events['event-triggers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostEventsEventTriggers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.events)['event-triggers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.events)['event-triggers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.events)['event-triggers']['post']>[0]
          options: Parameters<(typeof client.events)['event-triggers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostEventsEventTriggersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getEventsEventTriggersIdQueryKey(
  params: Parameters<(typeof client.events)['event-triggers']>[0],
) {
  return ['events', '/events/event-triggers/{id}', params] as const
}

export function getEventsEventTriggersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.events)['event-triggers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.events)['event-triggers']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.events)['event-triggers']>[0],
  options: Parameters<ReturnType<(typeof client.events)['event-triggers']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.events)['event-triggers']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEventsEventTriggersIdQueryKey>
  >({
    queryKey: getEventsEventTriggersIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events['event-triggers'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectEventsEventTriggersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.events)['event-triggers']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.events)['event-triggers']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.events)['event-triggers']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.events)['event-triggers']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEventsEventTriggersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.events)['event-triggers']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getEventsEventTriggersIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutEventsEventTriggersIdMutationKey() {
  return ['events', '/events/event-triggers/{id}', 'PUT'] as const
}

export function getPutEventsEventTriggersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.events)['event-triggers']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.events)['event-triggers']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.events)['event-triggers']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.events)['event-triggers']>['put']>[0]
      options: Parameters<ReturnType<(typeof client.events)['event-triggers']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEventsEventTriggersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events['event-triggers'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutEventsEventTriggersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.events)['event-triggers']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.events)['event-triggers']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.events)['event-triggers']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.events)['event-triggers']>['put']>[0]
          options: Parameters<ReturnType<(typeof client.events)['event-triggers']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutEventsEventTriggersIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteEventsEventTriggersIdMutationKey() {
  return ['events', '/events/event-triggers/{id}', 'DELETE'] as const
}

export function getDeleteEventsEventTriggersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.events)['event-triggers']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.events)['event-triggers']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.events)['event-triggers']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.events)['event-triggers']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client.events)['event-triggers']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEventsEventTriggersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events['event-triggers'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteEventsEventTriggersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.events)['event-triggers']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.events)['event-triggers']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.events)['event-triggers']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.events)['event-triggers']>['delete']>[0]
          options: Parameters<ReturnType<(typeof client.events)['event-triggers']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteEventsEventTriggersIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getNotificationsEmailTemplatesQueryKey(
  options: Parameters<(typeof client.notifications)['email-templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications/email-templates', keyArgs] as const
}

export function getNotificationsEmailTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.notifications)['email-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.notifications)['email-templates']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.notifications)['email-templates']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.notifications)['email-templates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsEmailTemplatesQueryKey>
  >({
    queryKey: getNotificationsEmailTemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.notifications['email-templates'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectNotificationsEmailTemplates<
  TData = Extract<
    Awaited<ReturnType<(typeof client.notifications)['email-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.notifications)['email-templates']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.notifications)['email-templates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsEmailTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.notifications)['email-templates']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNotificationsEmailTemplatesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostNotificationsEmailTemplatesMutationKey() {
  return ['notifications', '/notifications/email-templates', 'POST'] as const
}

export function getPostNotificationsEmailTemplatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.notifications)['email-templates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.notifications)['email-templates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.notifications)['email-templates']['post']>[0]
      options: Parameters<(typeof client.notifications)['email-templates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotificationsEmailTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications['email-templates'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostNotificationsEmailTemplates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.notifications)['email-templates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.notifications)['email-templates']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.notifications)['email-templates']['post']>[0]
          options: Parameters<(typeof client.notifications)['email-templates']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNotificationsEmailTemplatesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getNotificationsEmailTemplatesIdQueryKey(
  params: Parameters<(typeof client.notifications)['email-templates']>[0],
) {
  return ['notifications', '/notifications/email-templates/{id}', params] as const
}

export function getNotificationsEmailTemplatesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.notifications)['email-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.notifications)['email-templates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.notifications)['email-templates']>[0],
  options: Parameters<ReturnType<(typeof client.notifications)['email-templates']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.notifications)['email-templates']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsEmailTemplatesIdQueryKey>
  >({
    queryKey: getNotificationsEmailTemplatesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.notifications['email-templates'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectNotificationsEmailTemplatesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.notifications)['email-templates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.notifications)['email-templates']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.notifications)['email-templates']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.notifications)['email-templates']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsEmailTemplatesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.notifications)['email-templates']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getNotificationsEmailTemplatesIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutNotificationsEmailTemplatesIdMutationKey() {
  return ['notifications', '/notifications/email-templates/{id}', 'PUT'] as const
}

export function getPutNotificationsEmailTemplatesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.notifications)['email-templates']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.notifications)['email-templates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.notifications)['email-templates']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.notifications)['email-templates']>['put']>[0]
      options: Parameters<ReturnType<(typeof client.notifications)['email-templates']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNotificationsEmailTemplatesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications['email-templates'](params).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPutNotificationsEmailTemplatesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.notifications)['email-templates']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.notifications)['email-templates']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.notifications)['email-templates']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.notifications)['email-templates']>['put']>[0]
          options: Parameters<
            ReturnType<(typeof client.notifications)['email-templates']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutNotificationsEmailTemplatesIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteNotificationsEmailTemplatesIdMutationKey() {
  return ['notifications', '/notifications/email-templates/{id}', 'DELETE'] as const
}

export function getDeleteNotificationsEmailTemplatesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.notifications)['email-templates']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.notifications)['email-templates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.notifications)['email-templates']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.notifications)['email-templates']>['delete']>[0]
      options: Parameters<ReturnType<(typeof client.notifications)['email-templates']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNotificationsEmailTemplatesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications['email-templates'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteNotificationsEmailTemplatesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.notifications)['email-templates']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.notifications)['email-templates']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.notifications)['email-templates']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.notifications)['email-templates']>['delete']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.notifications)['email-templates']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteNotificationsEmailTemplatesIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteNotificationsHistoryMutationKey() {
  return ['notifications', '/notifications/history', 'DELETE'] as const
}

export function getDeleteNotificationsHistoryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.history.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.notifications.history.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.notifications.history.delete>[0]
      options: Parameters<typeof client.notifications.history.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNotificationsHistoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications.history.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteNotificationsHistory<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.history.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.notifications.history.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.notifications.history.delete>[0]
          options: Parameters<typeof client.notifications.history.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteNotificationsHistoryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getNotificationsHistoryTasksIdQueryKey(
  params: Parameters<typeof client.notifications.history.tasks>[0],
) {
  return ['notifications', '/notifications/history/tasks/{id}', params] as const
}

export function getNotificationsHistoryTasksIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications.history.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications.history.tasks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.notifications.history.tasks>[0],
  options: Parameters<ReturnType<typeof client.notifications.history.tasks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.notifications.history.tasks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsHistoryTasksIdQueryKey>
  >({
    queryKey: getNotificationsHistoryTasksIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.notifications.history
        .tasks(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectNotificationsHistoryTasksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.notifications.history.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.notifications.history.tasks>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.notifications.history.tasks>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.notifications.history.tasks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsHistoryTasksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.notifications.history.tasks>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getNotificationsHistoryTasksIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getNotificationsNotificationDefinitionsQueryKey(
  options: Parameters<(typeof client.notifications)['notification-definitions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications/notification-definitions', keyArgs] as const
}

export function getNotificationsNotificationDefinitionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.notifications)['notification-definitions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.notifications)['notification-definitions']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.notifications)['notification-definitions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.notifications)['notification-definitions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsNotificationDefinitionsQueryKey>
  >({
    queryKey: getNotificationsNotificationDefinitionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.notifications['notification-definitions'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectNotificationsNotificationDefinitions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.notifications)['notification-definitions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.notifications)['notification-definitions']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.notifications)['notification-definitions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsNotificationDefinitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.notifications)['notification-definitions']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getNotificationsNotificationDefinitionsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostNotificationsNotificationDefinitionsMutationKey() {
  return ['notifications', '/notifications/notification-definitions', 'POST'] as const
}

export function getPostNotificationsNotificationDefinitionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.notifications)['notification-definitions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.notifications)['notification-definitions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.notifications)['notification-definitions']['post']>[0]
      options: Parameters<(typeof client.notifications)['notification-definitions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNotificationsNotificationDefinitionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications['notification-definitions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostNotificationsNotificationDefinitions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.notifications)['notification-definitions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.notifications)['notification-definitions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.notifications)['notification-definitions']['post']>[0]
          options: Parameters<(typeof client.notifications)['notification-definitions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostNotificationsNotificationDefinitionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getNotificationsNotificationDefinitionsIdQueryKey(
  params: Parameters<(typeof client.notifications)['notification-definitions']>[0],
) {
  return ['notifications', '/notifications/notification-definitions/{id}', params] as const
}

export function getNotificationsNotificationDefinitionsIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.notifications)['notification-definitions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.notifications)['notification-definitions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.notifications)['notification-definitions']>[0],
  options: Parameters<
    ReturnType<(typeof client.notifications)['notification-definitions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.notifications)['notification-definitions']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNotificationsNotificationDefinitionsIdQueryKey>
  >({
    queryKey: getNotificationsNotificationDefinitionsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.notifications['notification-definitions'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectNotificationsNotificationDefinitionsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.notifications)['notification-definitions']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.notifications)['notification-definitions']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.notifications)['notification-definitions']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.notifications)['notification-definitions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNotificationsNotificationDefinitionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.notifications)['notification-definitions']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getNotificationsNotificationDefinitionsIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutNotificationsNotificationDefinitionsIdMutationKey() {
  return ['notifications', '/notifications/notification-definitions/{id}', 'PUT'] as const
}

export function getPutNotificationsNotificationDefinitionsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.notifications)['notification-definitions']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.notifications)['notification-definitions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.notifications)['notification-definitions']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.notifications)['notification-definitions']>['put']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.notifications)['notification-definitions']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutNotificationsNotificationDefinitionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications['notification-definitions'](params).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPutNotificationsNotificationDefinitionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.notifications)['notification-definitions']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.notifications)['notification-definitions']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.notifications)['notification-definitions']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.notifications)['notification-definitions']>['put']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.notifications)['notification-definitions']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutNotificationsNotificationDefinitionsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteNotificationsNotificationDefinitionsIdMutationKey() {
  return ['notifications', '/notifications/notification-definitions/{id}', 'DELETE'] as const
}

export function getDeleteNotificationsNotificationDefinitionsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.notifications)['notification-definitions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.notifications)['notification-definitions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.notifications)['notification-definitions']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.notifications)['notification-definitions']>['delete']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.notifications)['notification-definitions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNotificationsNotificationDefinitionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.notifications['notification-definitions'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteNotificationsNotificationDefinitionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.notifications)['notification-definitions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.notifications)['notification-definitions']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.notifications)['notification-definitions']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.notifications)['notification-definitions']>['delete']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.notifications)['notification-definitions']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteNotificationsNotificationDefinitionsIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostOauthTokenMutationKey() {
  return ['oauth', '/oauth/token', 'POST'] as const
}

export function getPostOauthTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth.token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.oauth.token.post>[0]
      options?: Parameters<typeof client.oauth.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauthTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostOauthToken<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.oauth.token.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.oauth.token.post>[0]
          options?: Parameters<typeof client.oauth.token.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOauthTokenMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostObjectsBatchDefaultObjectMutationKey() {
  return ['objects', '/objects/batch/default/{object}', 'POST'] as const
}

export function getPostObjectsBatchDefaultObjectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects.batch.default>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.objects.batch.default>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.objects.batch.default>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.objects.batch.default>['post']>[0]
      options: Parameters<ReturnType<typeof client.objects.batch.default>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostObjectsBatchDefaultObjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.objects.batch.default(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostObjectsBatchDefaultObject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects.batch.default>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.objects.batch.default>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.objects.batch.default>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.objects.batch.default>['post']>[0]
          options: Parameters<ReturnType<typeof client.objects.batch.default>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostObjectsBatchDefaultObjectMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getObjectsDefinitionsDefaultQueryKey(
  options: Parameters<typeof client.objects.definitions.default.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['objects', '/objects/definitions/default', keyArgs] as const
}

export function getObjectsDefinitionsDefaultQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.objects.definitions.default.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.objects.definitions.default.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.objects.definitions.default.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.objects.definitions.default.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getObjectsDefinitionsDefaultQueryKey>
  >({
    queryKey: getObjectsDefinitionsDefaultQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.objects.definitions.default.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectObjectsDefinitionsDefault<
  TData = Extract<
    Awaited<ReturnType<typeof client.objects.definitions.default.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.objects.definitions.default.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.objects.definitions.default.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getObjectsDefinitionsDefaultQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.objects.definitions.default.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getObjectsDefinitionsDefaultQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostObjectsDefinitionsDefaultMutationKey() {
  return ['objects', '/objects/definitions/default', 'POST'] as const
}

export function getPostObjectsDefinitionsDefaultMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.objects.definitions.default.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.objects.definitions.default.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.objects.definitions.default.post>[0]
      options: Parameters<typeof client.objects.definitions.default.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostObjectsDefinitionsDefaultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.objects.definitions.default.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostObjectsDefinitionsDefault<
  TError = Exclude<
    Awaited<ReturnType<typeof client.objects.definitions.default.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.objects.definitions.default.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.objects.definitions.default.post>[0]
          options: Parameters<typeof client.objects.definitions.default.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostObjectsDefinitionsDefaultMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getObjectsDefinitionsDefaultObjectQueryKey(
  params: Parameters<typeof client.objects.definitions.default>[0],
) {
  return ['objects', '/objects/definitions/default/{object}', params] as const
}

export function getObjectsDefinitionsDefaultObjectQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.objects.definitions.default>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects.definitions.default>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.objects.definitions.default>[0],
  options: Parameters<ReturnType<typeof client.objects.definitions.default>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.objects.definitions.default>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getObjectsDefinitionsDefaultObjectQueryKey>
  >({
    queryKey: getObjectsDefinitionsDefaultObjectQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.objects.definitions
        .default(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectObjectsDefinitionsDefaultObject<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.objects.definitions.default>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects.definitions.default>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.objects.definitions.default>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.objects.definitions.default>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getObjectsDefinitionsDefaultObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.objects.definitions.default>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getObjectsDefinitionsDefaultObjectQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteObjectsDefinitionsDefaultObjectMutationKey() {
  return ['objects', '/objects/definitions/default/{object}', 'DELETE'] as const
}

export function getDeleteObjectsDefinitionsDefaultObjectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects.definitions.default>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.objects.definitions.default>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.objects.definitions.default>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.objects.definitions.default>['delete']>[0]
      options: Parameters<ReturnType<typeof client.objects.definitions.default>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteObjectsDefinitionsDefaultObjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.objects.definitions.default(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteObjectsDefinitionsDefaultObject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects.definitions.default>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.objects.definitions.default>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.objects.definitions.default>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.objects.definitions.default>['delete']>[0]
          options: Parameters<ReturnType<typeof client.objects.definitions.default>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteObjectsDefinitionsDefaultObjectMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getObjectsJobsQueryKey(options: Parameters<typeof client.objects.jobs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['objects', '/objects/jobs', keyArgs] as const
}

export function getObjectsJobsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.objects.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.objects.jobs.get>>['error'], null>,
>(options: Parameters<typeof client.objects.jobs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.objects.jobs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getObjectsJobsQueryKey>
  >({
    queryKey: getObjectsJobsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.objects.jobs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectObjectsJobs<
  TData = Extract<Awaited<ReturnType<typeof client.objects.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.objects.jobs.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.objects.jobs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getObjectsJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.objects.jobs.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getObjectsJobsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostObjectsJobsMutationKey() {
  return ['objects', '/objects/jobs', 'POST'] as const
}

export function getPostObjectsJobsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.objects.jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.objects.jobs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.objects.jobs.post>[0]
      options: Parameters<typeof client.objects.jobs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostObjectsJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.objects.jobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostObjectsJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.objects.jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.objects.jobs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.objects.jobs.post>[0]
          options: Parameters<typeof client.objects.jobs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostObjectsJobsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getObjectsJobsIdQueryKey(params: Parameters<typeof client.objects.jobs>[0]) {
  return ['objects', '/objects/jobs/{id}', params] as const
}

export function getObjectsJobsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.objects.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects.jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.objects.jobs>[0],
  options: Parameters<ReturnType<typeof client.objects.jobs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.objects.jobs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getObjectsJobsIdQueryKey>
  >({
    queryKey: getObjectsJobsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.objects
        .jobs(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectObjectsJobsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.objects.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects.jobs>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.objects.jobs>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.objects.jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getObjectsJobsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.objects.jobs>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getObjectsJobsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getObjectsJobsIdErrorsQueryKey(params: Parameters<typeof client.objects.jobs>[0]) {
  return ['objects', '/objects/jobs/{id}/errors', params] as const
}

export function getObjectsJobsIdErrorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.objects.jobs>['errors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects.jobs>['errors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.objects.jobs>[0],
  options: Parameters<ReturnType<typeof client.objects.jobs>['errors']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.objects.jobs>['errors']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getObjectsJobsIdErrorsQueryKey>
  >({
    queryKey: getObjectsJobsIdErrorsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.objects
        .jobs(params)
        .errors.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectObjectsJobsIdErrors<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.objects.jobs>['errors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects.jobs>['errors']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.objects.jobs>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.objects.jobs>['errors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getObjectsJobsIdErrorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.objects.jobs>['errors']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getObjectsJobsIdErrorsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostObjectsJobsIdFilesMutationKey() {
  return ['objects', '/objects/jobs/{id}/files', 'POST'] as const
}

export function getPostObjectsJobsIdFilesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects.jobs>['files']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.objects.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.objects.jobs>['files']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.objects.jobs>['files']['post']>[0]
      options: Parameters<ReturnType<typeof client.objects.jobs>['files']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostObjectsJobsIdFilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.objects.jobs(params).files.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostObjectsJobsIdFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects.jobs>['files']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.objects.jobs>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.objects.jobs>['files']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.objects.jobs>['files']['post']>[0]
          options: Parameters<ReturnType<typeof client.objects.jobs>['files']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostObjectsJobsIdFilesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostObjectsMigrationsMutationKey() {
  return ['objects', '/objects/migrations', 'POST'] as const
}

export function getPostObjectsMigrationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.objects.migrations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.objects.migrations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.objects.migrations.post>[0]
      options: Parameters<typeof client.objects.migrations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostObjectsMigrationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.objects.migrations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostObjectsMigrations<
  TError = Exclude<Awaited<ReturnType<typeof client.objects.migrations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.objects.migrations.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.objects.migrations.post>[0]
          options: Parameters<typeof client.objects.migrations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostObjectsMigrationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getObjectsRecordsDefaultObjectQueryKey(
  params: Parameters<typeof client.objects.records.default>[0],
  options: Parameters<ReturnType<typeof client.objects.records.default>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['objects', '/objects/records/default/{object}', params, keyArgs] as const
}

export function getObjectsRecordsDefaultObjectQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.objects.records.default>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects.records.default>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.objects.records.default>[0],
  options: Parameters<ReturnType<typeof client.objects.records.default>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.objects.records.default>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getObjectsRecordsDefaultObjectQueryKey>
  >({
    queryKey: getObjectsRecordsDefaultObjectQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.objects.records
        .default(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectObjectsRecordsDefaultObject<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.objects.records.default>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects.records.default>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.objects.records.default>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.objects.records.default>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getObjectsRecordsDefaultObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.objects.records.default>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getObjectsRecordsDefaultObjectQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostObjectsRecordsDefaultObjectMutationKey() {
  return ['objects', '/objects/records/default/{object}', 'POST'] as const
}

export function getPostObjectsRecordsDefaultObjectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects.records.default>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.objects.records.default>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.objects.records.default>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.objects.records.default>['post']>[0]
      options: Parameters<ReturnType<typeof client.objects.records.default>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostObjectsRecordsDefaultObjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.objects.records.default(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostObjectsRecordsDefaultObject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects.records.default>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.objects.records.default>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.objects.records.default>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.objects.records.default>['post']>[0]
          options: Parameters<ReturnType<typeof client.objects.records.default>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostObjectsRecordsDefaultObjectMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getObjectsRecordsDefaultObjectIdQueryKey(
  params: Parameters<typeof client.objects.records.default>[0],
  params2: Parameters<ReturnType<typeof client.objects.records.default>>[0],
) {
  return ['objects', '/objects/records/default/{object}/{id}', params, params2] as const
}

export function getObjectsRecordsDefaultObjectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects.records.default>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.objects.records.default>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.objects.records.default>[0],
  params2: Parameters<ReturnType<typeof client.objects.records.default>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.objects.records.default>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects.records.default>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getObjectsRecordsDefaultObjectIdQueryKey>
  >({
    queryKey: getObjectsRecordsDefaultObjectIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.objects.records
        .default(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectObjectsRecordsDefaultObjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects.records.default>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.objects.records.default>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.objects.records.default>[0],
  params2: () => Parameters<ReturnType<typeof client.objects.records.default>>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects.records.default>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getObjectsRecordsDefaultObjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.objects.records.default>>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getObjectsRecordsDefaultObjectIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutObjectsRecordsDefaultObjectIdMutationKey() {
  return ['objects', '/objects/records/default/{object}/{id}', 'PUT'] as const
}

export function getPutObjectsRecordsDefaultObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.objects.records.default>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.objects.records.default>[0],
  params2: Parameters<ReturnType<typeof client.objects.records.default>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects.records.default>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.objects.records.default>>['put']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.objects.records.default>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutObjectsRecordsDefaultObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.objects.records
        .default(params)(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutObjectsRecordsDefaultObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.objects.records.default>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.objects.records.default>[0],
  params2: () => Parameters<ReturnType<typeof client.objects.records.default>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects.records.default>>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.objects.records.default>>['put']>[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.objects.records.default>>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutObjectsRecordsDefaultObjectIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteObjectsRecordsDefaultObjectIdMutationKey() {
  return ['objects', '/objects/records/default/{object}/{id}', 'DELETE'] as const
}

export function getDeleteObjectsRecordsDefaultObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.objects.records.default>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.objects.records.default>[0],
  params2: Parameters<ReturnType<typeof client.objects.records.default>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects.records.default>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.objects.records.default>>['delete']>[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.objects.records.default>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteObjectsRecordsDefaultObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.objects.records
        .default(params)(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteObjectsRecordsDefaultObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.objects.records.default>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.objects.records.default>[0],
  params2: () => Parameters<ReturnType<typeof client.objects.records.default>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.objects.records.default>>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.objects.records.default>>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.objects.records.default>>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteObjectsRecordsDefaultObjectIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchObjectsRecordsDefaultObjectIdMutationKey() {
  return ['objects', '/objects/records/default/{object}/{id}', 'PATCH'] as const
}

export function getPatchObjectsRecordsDefaultObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.objects.records.default>>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.objects.records.default>[0],
  params2: Parameters<ReturnType<typeof client.objects.records.default>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects.records.default>>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.objects.records.default>>['patch']>[0]
      options: Parameters<ReturnType<ReturnType<typeof client.objects.records.default>>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchObjectsRecordsDefaultObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.objects.records
        .default(params)(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchObjectsRecordsDefaultObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.objects.records.default>>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.objects.records.default>[0],
  params2: () => Parameters<ReturnType<typeof client.objects.records.default>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.objects.records.default>>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.objects.records.default>>['patch']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.objects.records.default>>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchObjectsRecordsDefaultObjectIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getQueryJobsQueryKey(options: Parameters<typeof client.query.jobs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['query', '/query/jobs', keyArgs] as const
}

export function getQueryJobsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.query.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.query.jobs.get>>['error'], null>,
>(options: Parameters<typeof client.query.jobs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.query.jobs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQueryJobsQueryKey>
  >({
    queryKey: getQueryJobsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.query.jobs.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectQueryJobs<
  TData = Extract<Awaited<ReturnType<typeof client.query.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.query.jobs.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.query.jobs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getQueryJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.query.jobs.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getQueryJobsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostQueryJobsMutationKey() {
  return ['query', '/query/jobs', 'POST'] as const
}

export function getPostQueryJobsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.query.jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.query.jobs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.query.jobs.post>[0]
      options: Parameters<typeof client.query.jobs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQueryJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.query.jobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostQueryJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.query.jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.query.jobs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.query.jobs.post>[0]
          options: Parameters<typeof client.query.jobs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQueryJobsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getQueryJobsJobIdQueryKey(params: Parameters<typeof client.query.jobs>[0]) {
  return ['query', '/query/jobs/{job-id}', params] as const
}

export function getQueryJobsJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.query.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.query.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.query.jobs>[0],
  options: Parameters<ReturnType<typeof client.query.jobs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.query.jobs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQueryJobsJobIdQueryKey>
  >({
    queryKey: getQueryJobsJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.query
        .jobs(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectQueryJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.query.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.query.jobs>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.query.jobs>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.query.jobs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQueryJobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.query.jobs>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getQueryJobsJobIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getDeleteQueryJobsJobIdMutationKey() {
  return ['query', '/query/jobs/{job-id}', 'DELETE'] as const
}

export function getDeleteQueryJobsJobIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.query.jobs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.query.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.query.jobs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.query.jobs>['delete']>[0]
      options: Parameters<ReturnType<typeof client.query.jobs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteQueryJobsJobIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.query.jobs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteQueryJobsJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.query.jobs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.query.jobs>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.query.jobs>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.query.jobs>['delete']>[0]
          options: Parameters<ReturnType<typeof client.query.jobs>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteQueryJobsJobIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostSettingsBatchRequestsMutationKey() {
  return ['settings', '/settings/batch-requests', 'POST'] as const
}

export function getPostSettingsBatchRequestsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['batch-requests']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.settings)['batch-requests']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.settings)['batch-requests']['post']>[0]
      options: Parameters<(typeof client.settings)['batch-requests']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsBatchRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.settings['batch-requests'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostSettingsBatchRequests<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.settings)['batch-requests']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.settings)['batch-requests']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.settings)['batch-requests']['post']>[0]
          options: Parameters<(typeof client.settings)['batch-requests']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSettingsBatchRequestsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getSettingsListingQueryKey() {
  return ['settings', '/settings/listing'] as const
}

export function getSettingsListingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.settings.listing.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.listing.get>>['error'], null>,
>(options: Parameters<typeof client.settings.listing.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.settings.listing.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsListingQueryKey>
  >({
    queryKey: getSettingsListingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.settings.listing.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectSettingsListing<
  TData = Extract<Awaited<ReturnType<typeof client.settings.listing.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.settings.listing.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.settings.listing.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsListingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.settings.listing.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSettingsListingQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getV1AccountingCodesQueryKey(
  options?: Parameters<(typeof client.v1)['accounting-codes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accounting-codes', keyArgs] as const
}

export function getV1AccountingCodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['accounting-codes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['accounting-codes']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1)['accounting-codes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['accounting-codes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AccountingCodesQueryKey>
  >({
    queryKey: getV1AccountingCodesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['accounting-codes'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1AccountingCodes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['accounting-codes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['accounting-codes']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['accounting-codes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountingCodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['accounting-codes']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1AccountingCodesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostV1AccountingCodesMutationKey() {
  return ['v1', '/v1/accounting-codes', 'POST'] as const
}

export function getPostV1AccountingCodesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['accounting-codes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['accounting-codes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['accounting-codes']['post']>[0]
      options?: Parameters<(typeof client.v1)['accounting-codes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AccountingCodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['accounting-codes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1AccountingCodes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['accounting-codes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['accounting-codes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['accounting-codes']['post']>[0]
          options?: Parameters<(typeof client.v1)['accounting-codes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1AccountingCodesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1AccountingCodesAcIdQueryKey(
  params: Parameters<(typeof client.v1)['accounting-codes']>[0],
) {
  return ['v1', '/v1/accounting-codes/{ac-id}', params] as const
}

export function getV1AccountingCodesAcIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['accounting-codes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['accounting-codes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['accounting-codes']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['accounting-codes']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['accounting-codes']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AccountingCodesAcIdQueryKey>
  >({
    queryKey: getV1AccountingCodesAcIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['accounting-codes'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1AccountingCodesAcId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['accounting-codes']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['accounting-codes']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1)['accounting-codes']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['accounting-codes']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountingCodesAcIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['accounting-codes']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1AccountingCodesAcIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutV1AccountingCodesAcIdMutationKey() {
  return ['v1', '/v1/accounting-codes/{ac-id}', 'PUT'] as const
}

export function getPutV1AccountingCodesAcIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['accounting-codes']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['accounting-codes']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['accounting-codes']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1)['accounting-codes']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['accounting-codes']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AccountingCodesAcIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['accounting-codes'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1AccountingCodesAcId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['accounting-codes']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['accounting-codes']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['accounting-codes']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v1)['accounting-codes']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.v1)['accounting-codes']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1AccountingCodesAcIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteV1AccountingCodesAcIdMutationKey() {
  return ['v1', '/v1/accounting-codes/{ac-id}', 'DELETE'] as const
}

export function getDeleteV1AccountingCodesAcIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['accounting-codes']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['accounting-codes']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['accounting-codes']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1)['accounting-codes']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['accounting-codes']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AccountingCodesAcIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['accounting-codes'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteV1AccountingCodesAcId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['accounting-codes']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['accounting-codes']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['accounting-codes']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v1)['accounting-codes']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.v1)['accounting-codes']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1AccountingCodesAcIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1AccountingCodesAcIdActivateMutationKey() {
  return ['v1', '/v1/accounting-codes/{ac-id}/activate', 'PUT'] as const
}

export function getPutV1AccountingCodesAcIdActivateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['accounting-codes']>['activate']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['accounting-codes']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['accounting-codes']>['activate']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1)['accounting-codes']>['activate']['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['accounting-codes']>['activate']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AccountingCodesAcIdActivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['accounting-codes'](params).activate.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1AccountingCodesAcIdActivate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['accounting-codes']>['activate']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['accounting-codes']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1)['accounting-codes']>['activate']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v1)['accounting-codes']>['activate']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1)['accounting-codes']>['activate']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1AccountingCodesAcIdActivateMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1AccountingCodesAcIdDeactivateMutationKey() {
  return ['v1', '/v1/accounting-codes/{ac-id}/deactivate', 'PUT'] as const
}

export function getPutV1AccountingCodesAcIdDeactivateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['accounting-codes']>['deactivate']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['accounting-codes']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['accounting-codes']>['deactivate']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1)['accounting-codes']>['deactivate']['put']>[0]
      options?: Parameters<
        ReturnType<(typeof client.v1)['accounting-codes']>['deactivate']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AccountingCodesAcIdDeactivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['accounting-codes'](params).deactivate.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1AccountingCodesAcIdDeactivate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['accounting-codes']>['deactivate']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['accounting-codes']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1)['accounting-codes']>['deactivate']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v1)['accounting-codes']>['deactivate']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1)['accounting-codes']>['deactivate']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1AccountingCodesAcIdDeactivateMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1AccountingPeriodsQueryKey(
  options?: Parameters<(typeof client.v1)['accounting-periods']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/accounting-periods', keyArgs] as const
}

export function getV1AccountingPeriodsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['accounting-periods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['accounting-periods']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1)['accounting-periods']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['accounting-periods']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AccountingPeriodsQueryKey>
  >({
    queryKey: getV1AccountingPeriodsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['accounting-periods'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1AccountingPeriods<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['accounting-periods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['accounting-periods']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['accounting-periods']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountingPeriodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['accounting-periods']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1AccountingPeriodsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostV1AccountingPeriodsMutationKey() {
  return ['v1', '/v1/accounting-periods', 'POST'] as const
}

export function getPostV1AccountingPeriodsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['accounting-periods']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['accounting-periods']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['accounting-periods']['post']>[0]
      options?: Parameters<(typeof client.v1)['accounting-periods']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AccountingPeriodsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['accounting-periods'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1AccountingPeriods<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['accounting-periods']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['accounting-periods']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['accounting-periods']['post']>[0]
          options?: Parameters<(typeof client.v1)['accounting-periods']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1AccountingPeriodsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1AccountingPeriodsApIdQueryKey(
  params: Parameters<(typeof client.v1)['accounting-periods']>[0],
) {
  return ['v1', '/v1/accounting-periods/{ap-id}', params] as const
}

export function getV1AccountingPeriodsApIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['accounting-periods']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['accounting-periods']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['accounting-periods']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['accounting-periods']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['accounting-periods']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AccountingPeriodsApIdQueryKey>
  >({
    queryKey: getV1AccountingPeriodsApIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['accounting-periods'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1AccountingPeriodsApId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['accounting-periods']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['accounting-periods']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1)['accounting-periods']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['accounting-periods']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountingPeriodsApIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['accounting-periods']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1AccountingPeriodsApIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutV1AccountingPeriodsApIdMutationKey() {
  return ['v1', '/v1/accounting-periods/{ap-id}', 'PUT'] as const
}

export function getPutV1AccountingPeriodsApIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['accounting-periods']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['accounting-periods']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['accounting-periods']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1)['accounting-periods']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['accounting-periods']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AccountingPeriodsApIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['accounting-periods'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1AccountingPeriodsApId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['accounting-periods']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['accounting-periods']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['accounting-periods']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v1)['accounting-periods']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.v1)['accounting-periods']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1AccountingPeriodsApIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteV1AccountingPeriodsApIdMutationKey() {
  return ['v1', '/v1/accounting-periods/{ap-id}', 'DELETE'] as const
}

export function getDeleteV1AccountingPeriodsApIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['accounting-periods']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['accounting-periods']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['accounting-periods']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1)['accounting-periods']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['accounting-periods']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AccountingPeriodsApIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['accounting-periods'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteV1AccountingPeriodsApId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['accounting-periods']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['accounting-periods']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['accounting-periods']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v1)['accounting-periods']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.v1)['accounting-periods']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1AccountingPeriodsApIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1AccountingPeriodsApIdCloseMutationKey() {
  return ['v1', '/v1/accounting-periods/{ap-id}/close', 'PUT'] as const
}

export function getPutV1AccountingPeriodsApIdCloseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['accounting-periods']>['close']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['accounting-periods']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['accounting-periods']>['close']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1)['accounting-periods']>['close']['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['accounting-periods']>['close']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AccountingPeriodsApIdCloseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['accounting-periods'](params).close.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1AccountingPeriodsApIdClose<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['accounting-periods']>['close']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['accounting-periods']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['accounting-periods']>['close']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v1)['accounting-periods']>['close']['put']>[0]
          options?: Parameters<
            ReturnType<(typeof client.v1)['accounting-periods']>['close']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1AccountingPeriodsApIdCloseMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1AccountingPeriodsApIdPendingCloseMutationKey() {
  return ['v1', '/v1/accounting-periods/{ap-id}/pending-close', 'PUT'] as const
}

export function getPutV1AccountingPeriodsApIdPendingCloseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['accounting-periods']>['pending-close']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['accounting-periods']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1)['accounting-periods']>['pending-close']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v1)['accounting-periods']>['pending-close']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1)['accounting-periods']>['pending-close']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AccountingPeriodsApIdPendingCloseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['accounting-periods'](params)['pending-close'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1AccountingPeriodsApIdPendingClose<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['accounting-periods']>['pending-close']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['accounting-periods']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1)['accounting-periods']>['pending-close']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v1)['accounting-periods']>['pending-close']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1)['accounting-periods']>['pending-close']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1AccountingPeriodsApIdPendingCloseMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1AccountingPeriodsApIdReopenMutationKey() {
  return ['v1', '/v1/accounting-periods/{ap-id}/reopen', 'PUT'] as const
}

export function getPutV1AccountingPeriodsApIdReopenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['accounting-periods']>['reopen']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['accounting-periods']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['accounting-periods']>['reopen']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1)['accounting-periods']>['reopen']['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['accounting-periods']>['reopen']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AccountingPeriodsApIdReopenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['accounting-periods'](params).reopen.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1AccountingPeriodsApIdReopen<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['accounting-periods']>['reopen']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['accounting-periods']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1)['accounting-periods']>['reopen']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v1)['accounting-periods']>['reopen']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1)['accounting-periods']>['reopen']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1AccountingPeriodsApIdReopenMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1AccountingPeriodsApIdRunTrialBalanceMutationKey() {
  return ['v1', '/v1/accounting-periods/{ap-id}/run-trial-balance', 'PUT'] as const
}

export function getPutV1AccountingPeriodsApIdRunTrialBalanceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['accounting-periods']>['run-trial-balance']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['accounting-periods']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1)['accounting-periods']>['run-trial-balance']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v1)['accounting-periods']>['run-trial-balance']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1)['accounting-periods']>['run-trial-balance']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AccountingPeriodsApIdRunTrialBalanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['accounting-periods'](params)[
        'run-trial-balance'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1AccountingPeriodsApIdRunTrialBalance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['accounting-periods']>['run-trial-balance']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['accounting-periods']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1)['accounting-periods']>['run-trial-balance']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v1)['accounting-periods']>['run-trial-balance']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1)['accounting-periods']>['run-trial-balance']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1AccountingPeriodsApIdRunTrialBalanceMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1AccountsMutationKey() {
  return ['v1', '/v1/accounts', 'POST'] as const
}

export function getPostV1AccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.accounts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.accounts.post>[0]
      options?: Parameters<typeof client.v1.accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1Accounts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.accounts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.accounts.post>[0]
          options?: Parameters<typeof client.v1.accounts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1AccountsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1AccountsBillingDocumentsFilesDeletionJobsMutationKey() {
  return ['v1', '/v1/accounts/billing-documents/files/deletion-jobs', 'POST'] as const
}

export function getPostV1AccountsBillingDocumentsFilesDeletionJobsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.accounts)['billing-documents']['files']['deletion-jobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v1.accounts)['billing-documents']['files']['deletion-jobs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.v1.accounts)['billing-documents']['files']['deletion-jobs']['post']
      >[0]
      options?: Parameters<
        (typeof client.v1.accounts)['billing-documents']['files']['deletion-jobs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AccountsBillingDocumentsFilesDeletionJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.accounts['billing-documents'].files[
        'deletion-jobs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1AccountsBillingDocumentsFilesDeletionJobs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.accounts)['billing-documents']['files']['deletion-jobs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.v1.accounts)['billing-documents']['files']['deletion-jobs']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.v1.accounts)['billing-documents']['files']['deletion-jobs']['post']
          >[0]
          options?: Parameters<
            (typeof client.v1.accounts)['billing-documents']['files']['deletion-jobs']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1AccountsBillingDocumentsFilesDeletionJobsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1AccountsBillingDocumentsFilesDeletionJobsJobIdQueryKey(
  params: Parameters<(typeof client.v1.accounts)['billing-documents']['files']['deletion-jobs']>[0],
) {
  return ['v1', '/v1/accounts/billing-documents/files/deletion-jobs/{jobId}', params] as const
}

export function getV1AccountsBillingDocumentsFilesDeletionJobsJobIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1.accounts)['billing-documents']['files']['deletion-jobs']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1.accounts)['billing-documents']['files']['deletion-jobs']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.accounts)['billing-documents']['files']['deletion-jobs']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1.accounts)['billing-documents']['files']['deletion-jobs']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v1.accounts)['billing-documents']['files']['deletion-jobs']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AccountsBillingDocumentsFilesDeletionJobsJobIdQueryKey>
  >({
    queryKey: getV1AccountsBillingDocumentsFilesDeletionJobsJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.accounts['billing-documents'].files['deletion-jobs'](
        params,
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1AccountsBillingDocumentsFilesDeletionJobsJobId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1.accounts)['billing-documents']['files']['deletion-jobs']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1.accounts)['billing-documents']['files']['deletion-jobs']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<
    (typeof client.v1.accounts)['billing-documents']['files']['deletion-jobs']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v1.accounts)['billing-documents']['files']['deletion-jobs']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountsBillingDocumentsFilesDeletionJobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1.accounts)['billing-documents']['files']['deletion-jobs']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1AccountsBillingDocumentsFilesDeletionJobsJobIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getV1AccountsAccountKeyQueryKey(params: Parameters<typeof client.v1.accounts>[0]) {
  return ['v1', '/v1/accounts/{account-key}', params] as const
}

export function getV1AccountsAccountKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.v1.accounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AccountsAccountKeyQueryKey>
  >({
    queryKey: getV1AccountsAccountKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1AccountsAccountKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.accounts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountsAccountKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.accounts>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1AccountsAccountKeyQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutV1AccountsAccountKeyMutationKey() {
  return ['v1', '/v1/accounts/{account-key}', 'PUT'] as const
}

export function getPutV1AccountsAccountKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.accounts>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.accounts>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AccountsAccountKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.accounts(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1AccountsAccountKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.accounts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.accounts>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.accounts>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1AccountsAccountKeyMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1AccountsAccountKeySummaryQueryKey(
  params: Parameters<typeof client.v1.accounts>[0],
) {
  return ['v1', '/v1/accounts/{account-key}/summary', params] as const
}

export function getV1AccountsAccountKeySummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['summary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.accounts>[0],
  options?: Parameters<ReturnType<typeof client.v1.accounts>['summary']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['summary']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AccountsAccountKeySummaryQueryKey>
  >({
    queryKey: getV1AccountsAccountKeySummaryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .accounts(params)
        .summary.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1AccountsAccountKeySummary<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['summary']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.accounts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.accounts>['summary']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AccountsAccountKeySummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.accounts>['summary']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1AccountsAccountKeySummaryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostV1AccountsIdBillingDocumentsGenerateMutationKey() {
  return ['v1', '/v1/accounts/{id}/billing-documents/generate', 'POST'] as const
}

export function getPostV1AccountsIdBillingDocumentsGenerateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.accounts>['billing-documents']['generate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.accounts>['billing-documents']['generate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.accounts>['billing-documents']['generate']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.accounts>['billing-documents']['generate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AccountsIdBillingDocumentsGenerateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .accounts(params)
        ['billing-documents'].generate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1AccountsIdBillingDocumentsGenerate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.accounts>['billing-documents']['generate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.accounts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.accounts>['billing-documents']['generate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.accounts>['billing-documents']['generate']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.accounts>['billing-documents']['generate']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1AccountsIdBillingDocumentsGenerateMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1ActionAmendMutationKey() {
  return ['v1', '/v1/action/amend', 'POST'] as const
}

export function getPostV1ActionAmendMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.action.amend.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.action.amend.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.action.amend.post>[0]
      options?: Parameters<typeof client.v1.action.amend.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ActionAmendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.action.amend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1ActionAmend<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.action.amend.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.action.amend.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.action.amend.post>[0]
          options?: Parameters<typeof client.v1.action.amend.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1ActionAmendMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1ActionCreateMutationKey() {
  return ['v1', '/v1/action/create', 'POST'] as const
}

export function getPostV1ActionCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.action.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.action.create.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.action.create.post>[0]
      options?: Parameters<typeof client.v1.action.create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ActionCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.action.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1ActionCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.action.create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.action.create.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.action.create.post>[0]
          options?: Parameters<typeof client.v1.action.create.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1ActionCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1ActionDeleteMutationKey() {
  return ['v1', '/v1/action/delete', 'POST'] as const
}

export function getPostV1ActionDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.action.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.action.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.action.delete.post>[0]
      options?: Parameters<typeof client.v1.action.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ActionDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.action.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1ActionDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.action.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.action.delete.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.action.delete.post>[0]
          options?: Parameters<typeof client.v1.action.delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1ActionDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1ActionExecuteMutationKey() {
  return ['v1', '/v1/action/execute', 'POST'] as const
}

export function getPostV1ActionExecuteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.action.execute.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.action.execute.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.action.execute.post>[0]
      options?: Parameters<typeof client.v1.action.execute.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ActionExecuteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.action.execute.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1ActionExecute<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.action.execute.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.action.execute.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.action.execute.post>[0]
          options?: Parameters<typeof client.v1.action.execute.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1ActionExecuteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1ActionGenerateMutationKey() {
  return ['v1', '/v1/action/generate', 'POST'] as const
}

export function getPostV1ActionGenerateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.action.generate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.action.generate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.action.generate.post>[0]
      options?: Parameters<typeof client.v1.action.generate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ActionGenerateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.action.generate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1ActionGenerate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.action.generate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.action.generate.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.action.generate.post>[0]
          options?: Parameters<typeof client.v1.action.generate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1ActionGenerateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1ActionQueryMutationKey() {
  return ['v1', '/v1/action/query', 'POST'] as const
}

export function getPostV1ActionQueryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.action.query.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.action.query.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.action.query.post>[0]
      options?: Parameters<typeof client.v1.action.query.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ActionQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.action.query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1ActionQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.action.query.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.action.query.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.action.query.post>[0]
          options?: Parameters<typeof client.v1.action.query.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1ActionQueryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1ActionQueryMoreMutationKey() {
  return ['v1', '/v1/action/queryMore', 'POST'] as const
}

export function getPostV1ActionQueryMoreMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.action.queryMore.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.action.queryMore.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.action.queryMore.post>[0]
      options?: Parameters<typeof client.v1.action.queryMore.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ActionQueryMoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.action.queryMore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1ActionQueryMore<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.action.queryMore.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.action.queryMore.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.action.queryMore.post>[0]
          options?: Parameters<typeof client.v1.action.queryMore.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1ActionQueryMoreMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1ActionSubscribeMutationKey() {
  return ['v1', '/v1/action/subscribe', 'POST'] as const
}

export function getPostV1ActionSubscribeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.action.subscribe.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.action.subscribe.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.action.subscribe.post>[0]
      options?: Parameters<typeof client.v1.action.subscribe.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ActionSubscribeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.action.subscribe.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1ActionSubscribe<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.action.subscribe.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.action.subscribe.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.action.subscribe.post>[0]
          options?: Parameters<typeof client.v1.action.subscribe.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1ActionSubscribeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1ActionUpdateMutationKey() {
  return ['v1', '/v1/action/update', 'POST'] as const
}

export function getPostV1ActionUpdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.action.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.action.update.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.action.update.post>[0]
      options?: Parameters<typeof client.v1.action.update.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ActionUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.action.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1ActionUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.action.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.action.update.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.action.update.post>[0]
          options?: Parameters<typeof client.v1.action.update.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1ActionUpdateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1AmendmentsSubscriptionsSubscriptionIdQueryKey(
  params: Parameters<typeof client.v1.amendments.subscriptions>[0],
) {
  return ['v1', '/v1/amendments/subscriptions/{subscription-id}', params] as const
}

export function getV1AmendmentsSubscriptionsSubscriptionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.amendments.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.amendments.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.amendments.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.v1.amendments.subscriptions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.amendments.subscriptions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AmendmentsSubscriptionsSubscriptionIdQueryKey>
  >({
    queryKey: getV1AmendmentsSubscriptionsSubscriptionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.amendments
        .subscriptions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1AmendmentsSubscriptionsSubscriptionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.amendments.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.amendments.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.amendments.subscriptions>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.amendments.subscriptions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AmendmentsSubscriptionsSubscriptionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.amendments.subscriptions>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1AmendmentsSubscriptionsSubscriptionIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getV1AmendmentsAmendmentKeyQueryKey(
  params: Parameters<typeof client.v1.amendments>[0],
) {
  return ['v1', '/v1/amendments/{amendment-key}', params] as const
}

export function getV1AmendmentsAmendmentKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.amendments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.amendments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.amendments>[0],
  options?: Parameters<ReturnType<typeof client.v1.amendments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.amendments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AmendmentsAmendmentKeyQueryKey>
  >({
    queryKey: getV1AmendmentsAmendmentKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .amendments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1AmendmentsAmendmentKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.amendments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.amendments>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.amendments>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.amendments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AmendmentsAmendmentKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.amendments>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1AmendmentsAmendmentKeyQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getV1AsyncJobsJobIdQueryKey(
  params: Parameters<(typeof client.v1)['async-jobs']>[0],
) {
  return ['v1', '/v1/async-jobs/{jobId}', params] as const
}

export function getV1AsyncJobsJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['async-jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['async-jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['async-jobs']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['async-jobs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['async-jobs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AsyncJobsJobIdQueryKey>
  >({
    queryKey: getV1AsyncJobsJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['async-jobs'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1AsyncJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['async-jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['async-jobs']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1)['async-jobs']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['async-jobs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AsyncJobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['async-jobs']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1AsyncJobsJobIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostV1AsyncOrdersMutationKey() {
  return ['v1', '/v1/async/orders', 'POST'] as const
}

export function getPostV1AsyncOrdersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.async.orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.async.orders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.async.orders.post>[0]
      options?: Parameters<typeof client.v1.async.orders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AsyncOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.async.orders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1AsyncOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.async.orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.async.orders.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.async.orders.post>[0]
          options?: Parameters<typeof client.v1.async.orders.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1AsyncOrdersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1AsyncOrdersPreviewMutationKey() {
  return ['v1', '/v1/async/orders/preview', 'POST'] as const
}

export function getPostV1AsyncOrdersPreviewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.async.orders.preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.async.orders.preview.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.async.orders.preview.post>[0]
      options?: Parameters<typeof client.v1.async.orders.preview.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AsyncOrdersPreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.async.orders.preview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1AsyncOrdersPreview<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.async.orders.preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.async.orders.preview.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.async.orders.preview.post>[0]
          options?: Parameters<typeof client.v1.async.orders.preview.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1AsyncOrdersPreviewMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1AttachmentsMutationKey() {
  return ['v1', '/v1/attachments', 'POST'] as const
}

export function getPostV1AttachmentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.attachments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.attachments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.attachments.post>[0]
      options: Parameters<typeof client.v1.attachments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AttachmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.attachments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1Attachments<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.attachments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.attachments.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.attachments.post>[0]
          options: Parameters<typeof client.v1.attachments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1AttachmentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1AttachmentsAttachmentIdQueryKey(
  params: Parameters<typeof client.v1.attachments>[0],
) {
  return ['v1', '/v1/attachments/{attachment-id}', params] as const
}

export function getV1AttachmentsAttachmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.attachments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.attachments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.attachments>[0],
  options?: Parameters<ReturnType<typeof client.v1.attachments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.attachments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AttachmentsAttachmentIdQueryKey>
  >({
    queryKey: getV1AttachmentsAttachmentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .attachments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1AttachmentsAttachmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.attachments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.attachments>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.attachments>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.attachments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AttachmentsAttachmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.attachments>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1AttachmentsAttachmentIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutV1AttachmentsAttachmentIdMutationKey() {
  return ['v1', '/v1/attachments/{attachment-id}', 'PUT'] as const
}

export function getPutV1AttachmentsAttachmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.attachments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.attachments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.attachments>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.attachments>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.attachments>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AttachmentsAttachmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.attachments(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1AttachmentsAttachmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.attachments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.attachments>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.attachments>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.attachments>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.attachments>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1AttachmentsAttachmentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteV1AttachmentsAttachmentIdMutationKey() {
  return ['v1', '/v1/attachments/{attachment-id}', 'DELETE'] as const
}

export function getDeleteV1AttachmentsAttachmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.attachments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.attachments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.attachments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.attachments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.attachments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AttachmentsAttachmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.attachments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteV1AttachmentsAttachmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.attachments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.attachments>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.attachments>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.attachments>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.attachments>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1AttachmentsAttachmentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1AttachmentsObjectTypeObjectKeyQueryKey(
  params: Parameters<typeof client.v1.attachments>[0],
  params2: Parameters<ReturnType<typeof client.v1.attachments>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.attachments>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/attachments/{object-type}/{object-key}', params, params2, keyArgs] as const
}

export function getV1AttachmentsObjectTypeObjectKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.attachments>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.attachments>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.attachments>[0],
  params2: Parameters<ReturnType<typeof client.v1.attachments>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.attachments>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.attachments>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AttachmentsObjectTypeObjectKeyQueryKey>
  >({
    queryKey: getV1AttachmentsObjectTypeObjectKeyQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .attachments(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1AttachmentsObjectTypeObjectKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.attachments>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.attachments>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.attachments>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.attachments>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.attachments>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AttachmentsObjectTypeObjectKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.attachments>>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1AttachmentsObjectTypeObjectKeyQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostV1BillRunsBillRunIdEmailsMutationKey() {
  return ['v1', '/v1/bill-runs/{billRunId}/emails', 'POST'] as const
}

export function getPostV1BillRunsBillRunIdEmailsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['bill-runs']>['emails']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['bill-runs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['bill-runs']>['emails']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1)['bill-runs']>['emails']['post']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['bill-runs']>['emails']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BillRunsBillRunIdEmailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['bill-runs'](params).emails.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1BillRunsBillRunIdEmails<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['bill-runs']>['emails']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['bill-runs']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['bill-runs']>['emails']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v1)['bill-runs']>['emails']['post']>[0]
          options?: Parameters<ReturnType<(typeof client.v1)['bill-runs']>['emails']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1BillRunsBillRunIdEmailsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1BillingDocumentsQueryKey(
  options: Parameters<(typeof client.v1)['billing-documents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/billing-documents', keyArgs] as const
}

export function getV1BillingDocumentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['billing-documents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['billing-documents']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.v1)['billing-documents']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['billing-documents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BillingDocumentsQueryKey>
  >({
    queryKey: getV1BillingDocumentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['billing-documents'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1BillingDocuments<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['billing-documents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['billing-documents']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['billing-documents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BillingDocumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1)['billing-documents']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV1BillingDocumentsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostV1BillingPreviewRunsMutationKey() {
  return ['v1', '/v1/billing-preview-runs', 'POST'] as const
}

export function getPostV1BillingPreviewRunsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['billing-preview-runs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['billing-preview-runs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['billing-preview-runs']['post']>[0]
      options?: Parameters<(typeof client.v1)['billing-preview-runs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BillingPreviewRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['billing-preview-runs'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1BillingPreviewRuns<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['billing-preview-runs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['billing-preview-runs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['billing-preview-runs']['post']>[0]
          options?: Parameters<(typeof client.v1)['billing-preview-runs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1BillingPreviewRunsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1BillingPreviewRunsBillingPreviewRunIdQueryKey(
  params: Parameters<(typeof client.v1)['billing-preview-runs']>[0],
) {
  return ['v1', '/v1/billing-preview-runs/{billingPreviewRunId}', params] as const
}

export function getV1BillingPreviewRunsBillingPreviewRunIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['billing-preview-runs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['billing-preview-runs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['billing-preview-runs']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['billing-preview-runs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['billing-preview-runs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BillingPreviewRunsBillingPreviewRunIdQueryKey>
  >({
    queryKey: getV1BillingPreviewRunsBillingPreviewRunIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['billing-preview-runs'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1BillingPreviewRunsBillingPreviewRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['billing-preview-runs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['billing-preview-runs']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1)['billing-preview-runs']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['billing-preview-runs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BillingPreviewRunsBillingPreviewRunIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['billing-preview-runs']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1BillingPreviewRunsBillingPreviewRunIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostV1BulkMutationKey() {
  return ['v1', '/v1/bulk', 'POST'] as const
}

export function getPostV1BulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.bulk.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.bulk.post>[0]
      options?: Parameters<typeof client.v1.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1Bulk<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.bulk.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.bulk.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.bulk.post>[0]
          options?: Parameters<typeof client.v1.bulk.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1BulkMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1BulkBulkKeyQueryKey(params: Parameters<typeof client.v1.bulk>[0]) {
  return ['v1', '/v1/bulk/{bulk-key}', params] as const
}

export function getV1BulkBulkKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.bulk>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.bulk>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.bulk>[0],
  options?: Parameters<ReturnType<typeof client.v1.bulk>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1.bulk>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1BulkBulkKeyQueryKey>
  >({
    queryKey: getV1BulkBulkKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .bulk(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1BulkBulkKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.bulk>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.bulk>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v1.bulk>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.bulk>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BulkBulkKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.bulk>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1BulkBulkKeyQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutV1BulkBulkKeyStopMutationKey() {
  return ['v1', '/v1/bulk/{bulk-key}/stop', 'PUT'] as const
}

export function getPutV1BulkBulkKeyStopMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bulk>['stop']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.bulk>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.bulk>['stop']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.bulk>['stop']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.bulk>['stop']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1BulkBulkKeyStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.bulk(params).stop.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1BulkBulkKeyStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bulk>['stop']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.bulk>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.bulk>['stop']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.bulk>['stop']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.bulk>['stop']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1BulkBulkKeyStopMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1CatalogProductProductIdQueryKey(
  params: Parameters<typeof client.v1.catalog.product>[0],
) {
  return ['v1', '/v1/catalog/product/{product-id}', params] as const
}

export function getV1CatalogProductProductIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.catalog.product>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.catalog.product>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.catalog.product>[0],
  options?: Parameters<ReturnType<typeof client.v1.catalog.product>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.catalog.product>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CatalogProductProductIdQueryKey>
  >({
    queryKey: getV1CatalogProductProductIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.catalog
        .product(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1CatalogProductProductId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.catalog.product>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.catalog.product>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.catalog.product>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.catalog.product>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CatalogProductProductIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.catalog.product>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1CatalogProductProductIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getV1CatalogProductsQueryKey(
  options?: Parameters<typeof client.v1.catalog.products.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/catalog/products', keyArgs] as const
}

export function getV1CatalogProductsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.catalog.products.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.catalog.products.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.catalog.products.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.catalog.products.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1CatalogProductsQueryKey>
  >({
    queryKey: getV1CatalogProductsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.catalog.products.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1CatalogProducts<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.catalog.products.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.catalog.products.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.catalog.products.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CatalogProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.catalog.products.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1CatalogProductsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostV1CatalogProductsProductIdShareMutationKey() {
  return ['v1', '/v1/catalog/products/{product-id}/share', 'POST'] as const
}

export function getPostV1CatalogProductsProductIdShareMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.catalog.products>['share']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.catalog.products>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.catalog.products>['share']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.catalog.products>['share']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.catalog.products>['share']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CatalogProductsProductIdShareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.catalog.products(params).share.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1CatalogProductsProductIdShare<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.catalog.products>['share']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.catalog.products>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.catalog.products>['share']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.catalog.products>['share']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.catalog.products>['share']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1CatalogProductsProductIdShareMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1ChargeRevenueSummariesSubscriptionChargesChargeKeyQueryKey(
  params: Parameters<(typeof client.v1)['charge-revenue-summaries']['subscription-charges']>[0],
) {
  return ['v1', '/v1/charge-revenue-summaries/subscription-charges/{charge-key}', params] as const
}

export function getV1ChargeRevenueSummariesSubscriptionChargesChargeKeyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1)['charge-revenue-summaries']['subscription-charges']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1)['charge-revenue-summaries']['subscription-charges']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['charge-revenue-summaries']['subscription-charges']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1)['charge-revenue-summaries']['subscription-charges']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v1)['charge-revenue-summaries']['subscription-charges']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ChargeRevenueSummariesSubscriptionChargesChargeKeyQueryKey>
  >({
    queryKey: getV1ChargeRevenueSummariesSubscriptionChargesChargeKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['charge-revenue-summaries']
        ['subscription-charges'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1ChargeRevenueSummariesSubscriptionChargesChargeKey<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1)['charge-revenue-summaries']['subscription-charges']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1)['charge-revenue-summaries']['subscription-charges']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<
    (typeof client.v1)['charge-revenue-summaries']['subscription-charges']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v1)['charge-revenue-summaries']['subscription-charges']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ChargeRevenueSummariesSubscriptionChargesChargeKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1)['charge-revenue-summaries']['subscription-charges']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ChargeRevenueSummariesSubscriptionChargesChargeKeyQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getV1ChargeRevenueSummariesCrsNumberQueryKey(
  params: Parameters<(typeof client.v1)['charge-revenue-summaries']>[0],
) {
  return ['v1', '/v1/charge-revenue-summaries/{crs-number}', params] as const
}

export function getV1ChargeRevenueSummariesCrsNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['charge-revenue-summaries']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['charge-revenue-summaries']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['charge-revenue-summaries']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['charge-revenue-summaries']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['charge-revenue-summaries']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ChargeRevenueSummariesCrsNumberQueryKey>
  >({
    queryKey: getV1ChargeRevenueSummariesCrsNumberQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['charge-revenue-summaries'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1ChargeRevenueSummariesCrsNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['charge-revenue-summaries']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['charge-revenue-summaries']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1)['charge-revenue-summaries']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['charge-revenue-summaries']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ChargeRevenueSummariesCrsNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['charge-revenue-summaries']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ChargeRevenueSummariesCrsNumberQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostV1ConnectionsMutationKey() {
  return ['v1', '/v1/connections', 'POST'] as const
}

export function getPostV1ConnectionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.connections.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.connections.post>[0]
      options: Parameters<typeof client.v1.connections.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.connections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1Connections<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.connections.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.v1.connections.post>[0]
          options: Parameters<typeof client.v1.connections.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1ConnectionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1ContactsContactIdScrubMutationKey() {
  return ['v1', '/v1/contacts/{contactId}/scrub', 'PUT'] as const
}

export function getPutV1ContactsContactIdScrubMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.contacts>['scrub']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.contacts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.contacts>['scrub']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.contacts>['scrub']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.contacts>['scrub']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ContactsContactIdScrubMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.contacts(params).scrub.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1ContactsContactIdScrub<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.contacts>['scrub']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.contacts>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.contacts>['scrub']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.contacts>['scrub']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.contacts>['scrub']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1ContactsContactIdScrubMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1CreditmemosQueryKey(
  options?: Parameters<typeof client.v1.creditmemos.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/creditmemos', keyArgs] as const
}

export function getV1CreditmemosQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.creditmemos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.creditmemos.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.creditmemos.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.creditmemos.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1CreditmemosQueryKey>
  >({
    queryKey: getV1CreditmemosQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.creditmemos.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1Creditmemos<
  TData = Extract<Awaited<ReturnType<typeof client.v1.creditmemos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.creditmemos.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.creditmemos.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1CreditmemosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.creditmemos.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1CreditmemosQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostV1CreditmemosMutationKey() {
  return ['v1', '/v1/creditmemos', 'POST'] as const
}

export function getPostV1CreditmemosMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.creditmemos.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.creditmemos.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.creditmemos.post>[0]
      options?: Parameters<typeof client.v1.creditmemos.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CreditmemosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.creditmemos.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1Creditmemos<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.creditmemos.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.creditmemos.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.creditmemos.post>[0]
          options?: Parameters<typeof client.v1.creditmemos.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1CreditmemosMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1CreditmemosCreditMemoIdQueryKey(
  params: Parameters<typeof client.v1.creditmemos>[0],
) {
  return ['v1', '/v1/creditmemos/{creditMemoId}', params] as const
}

export function getV1CreditmemosCreditMemoIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.creditmemos>[0],
  options?: Parameters<ReturnType<typeof client.v1.creditmemos>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CreditmemosCreditMemoIdQueryKey>
  >({
    queryKey: getV1CreditmemosCreditMemoIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .creditmemos(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1CreditmemosCreditMemoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.creditmemos>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CreditmemosCreditMemoIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.creditmemos>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1CreditmemosCreditMemoIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutV1CreditmemosCreditMemoIdMutationKey() {
  return ['v1', '/v1/creditmemos/{creditMemoId}', 'PUT'] as const
}

export function getPutV1CreditmemosCreditMemoIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.creditmemos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.creditmemos>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.creditmemos>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1CreditmemosCreditMemoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.creditmemos(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1CreditmemosCreditMemoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.creditmemos>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.creditmemos>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.creditmemos>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1CreditmemosCreditMemoIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteV1CreditmemosCreditMemoIdMutationKey() {
  return ['v1', '/v1/creditmemos/{creditMemoId}', 'DELETE'] as const
}

export function getDeleteV1CreditmemosCreditMemoIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.creditmemos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.creditmemos>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.creditmemos>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1CreditmemosCreditMemoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.creditmemos(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteV1CreditmemosCreditMemoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.creditmemos>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.creditmemos>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.creditmemos>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1CreditmemosCreditMemoIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1CreditmemosCreditMemoIdApplyMutationKey() {
  return ['v1', '/v1/creditmemos/{creditMemoId}/apply', 'PUT'] as const
}

export function getPutV1CreditmemosCreditMemoIdApplyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['apply']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.creditmemos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['apply']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.creditmemos>['apply']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.creditmemos>['apply']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1CreditmemosCreditMemoIdApplyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.creditmemos(params).apply.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1CreditmemosCreditMemoIdApply<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['apply']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.creditmemos>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['apply']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.creditmemos>['apply']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.creditmemos>['apply']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1CreditmemosCreditMemoIdApplyMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1CreditmemosCreditMemoIdCancelMutationKey() {
  return ['v1', '/v1/creditmemos/{creditMemoId}/cancel', 'PUT'] as const
}

export function getPutV1CreditmemosCreditMemoIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.creditmemos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['cancel']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.creditmemos>['cancel']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.creditmemos>['cancel']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1CreditmemosCreditMemoIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.creditmemos(params).cancel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1CreditmemosCreditMemoIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.creditmemos>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['cancel']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.creditmemos>['cancel']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.creditmemos>['cancel']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1CreditmemosCreditMemoIdCancelMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1CreditmemosCreditMemoIdEmailsMutationKey() {
  return ['v1', '/v1/creditmemos/{creditMemoId}/emails', 'POST'] as const
}

export function getPostV1CreditmemosCreditMemoIdEmailsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['emails']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.creditmemos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['emails']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.creditmemos>['emails']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.creditmemos>['emails']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CreditmemosCreditMemoIdEmailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.creditmemos(params).emails.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1CreditmemosCreditMemoIdEmails<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['emails']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.creditmemos>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['emails']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.creditmemos>['emails']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.creditmemos>['emails']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1CreditmemosCreditMemoIdEmailsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1CreditmemosCreditMemoIdFilesMutationKey() {
  return ['v1', '/v1/creditmemos/{creditMemoId}/files', 'POST'] as const
}

export function getPostV1CreditmemosCreditMemoIdFilesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['files']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.creditmemos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['files']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.creditmemos>['files']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.creditmemos>['files']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CreditmemosCreditMemoIdFilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.creditmemos(params).files.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1CreditmemosCreditMemoIdFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['files']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.creditmemos>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['files']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.creditmemos>['files']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.creditmemos>['files']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1CreditmemosCreditMemoIdFilesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1CreditmemosCreditMemoIdItemsQueryKey(
  params: Parameters<typeof client.v1.creditmemos>[0],
  options?: Parameters<ReturnType<typeof client.v1.creditmemos>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/creditmemos/{creditMemoId}/items', params, keyArgs] as const
}

export function getV1CreditmemosCreditMemoIdItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.creditmemos>[0],
  options?: Parameters<ReturnType<typeof client.v1.creditmemos>['items']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CreditmemosCreditMemoIdItemsQueryKey>
  >({
    queryKey: getV1CreditmemosCreditMemoIdItemsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .creditmemos(params)
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1CreditmemosCreditMemoIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['items']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.creditmemos>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CreditmemosCreditMemoIdItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.creditmemos>['items']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1CreditmemosCreditMemoIdItemsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getV1CreditmemosCreditMemoIdItemsCmitemidQueryKey(
  params: Parameters<typeof client.v1.creditmemos>[0],
  params2: Parameters<ReturnType<typeof client.v1.creditmemos>['items']>[0],
) {
  return ['v1', '/v1/creditmemos/{creditMemoId}/items/{cmitemid}', params, params2] as const
}

export function getV1CreditmemosCreditMemoIdItemsCmitemidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.creditmemos>['items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.creditmemos>['items']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.creditmemos>[0],
  params2: Parameters<ReturnType<typeof client.v1.creditmemos>['items']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.creditmemos>['items']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.creditmemos>['items']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CreditmemosCreditMemoIdItemsCmitemidQueryKey>
  >({
    queryKey: getV1CreditmemosCreditMemoIdItemsCmitemidQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .creditmemos(params)
        .items(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1CreditmemosCreditMemoIdItemsCmitemid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.creditmemos>['items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.creditmemos>['items']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.creditmemos>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.creditmemos>['items']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.creditmemos>['items']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CreditmemosCreditMemoIdItemsCmitemidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.creditmemos>['items']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1CreditmemosCreditMemoIdItemsCmitemidQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getV1CreditmemosCreditMemoIdItemsCmitemidTaxationItemsQueryKey(
  params: Parameters<typeof client.v1.creditmemos>[0],
  params2: Parameters<ReturnType<typeof client.v1.creditmemos>['items']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.creditmemos>['items']>['taxation-items']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/creditmemos/{creditMemoId}/items/{cmitemid}/taxation-items',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1CreditmemosCreditMemoIdItemsCmitemidTaxationItemsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.creditmemos>['items']>['taxation-items']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.creditmemos>['items']>['taxation-items']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.creditmemos>[0],
  params2: Parameters<ReturnType<typeof client.v1.creditmemos>['items']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.creditmemos>['items']>['taxation-items']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.creditmemos>['items']>['taxation-items']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CreditmemosCreditMemoIdItemsCmitemidTaxationItemsQueryKey>
  >({
    queryKey: getV1CreditmemosCreditMemoIdItemsCmitemidTaxationItemsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .creditmemos(params)
        .items(params2)
        ['taxation-items'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1CreditmemosCreditMemoIdItemsCmitemidTaxationItems<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.creditmemos>['items']>['taxation-items']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.creditmemos>['items']>['taxation-items']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.creditmemos>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.creditmemos>['items']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.creditmemos>['items']>['taxation-items']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CreditmemosCreditMemoIdItemsCmitemidTaxationItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.creditmemos>['items']>['taxation-items']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1CreditmemosCreditMemoIdItemsCmitemidTaxationItemsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getV1CreditmemosCreditMemoIdPartsQueryKey(
  params: Parameters<typeof client.v1.creditmemos>[0],
  options?: Parameters<ReturnType<typeof client.v1.creditmemos>['parts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/creditmemos/{creditMemoId}/parts', params, keyArgs] as const
}

export function getV1CreditmemosCreditMemoIdPartsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['parts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['parts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.creditmemos>[0],
  options?: Parameters<ReturnType<typeof client.v1.creditmemos>['parts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['parts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CreditmemosCreditMemoIdPartsQueryKey>
  >({
    queryKey: getV1CreditmemosCreditMemoIdPartsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .creditmemos(params)
        .parts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1CreditmemosCreditMemoIdParts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['parts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['parts']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.creditmemos>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['parts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CreditmemosCreditMemoIdPartsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.creditmemos>['parts']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1CreditmemosCreditMemoIdPartsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getV1CreditmemosCreditMemoIdPartsPartidQueryKey(
  params: Parameters<typeof client.v1.creditmemos>[0],
  params2: Parameters<ReturnType<typeof client.v1.creditmemos>['parts']>[0],
) {
  return ['v1', '/v1/creditmemos/{creditMemoId}/parts/{partid}', params, params2] as const
}

export function getV1CreditmemosCreditMemoIdPartsPartidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.creditmemos>['parts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.creditmemos>['parts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.creditmemos>[0],
  params2: Parameters<ReturnType<typeof client.v1.creditmemos>['parts']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.creditmemos>['parts']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.creditmemos>['parts']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CreditmemosCreditMemoIdPartsPartidQueryKey>
  >({
    queryKey: getV1CreditmemosCreditMemoIdPartsPartidQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .creditmemos(params)
        .parts(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1CreditmemosCreditMemoIdPartsPartid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.creditmemos>['parts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.creditmemos>['parts']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.creditmemos>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.creditmemos>['parts']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.creditmemos>['parts']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CreditmemosCreditMemoIdPartsPartidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.creditmemos>['parts']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1CreditmemosCreditMemoIdPartsPartidQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getV1CreditmemosCreditMemoIdPartsPartidItempartsQueryKey(
  params: Parameters<typeof client.v1.creditmemos>[0],
  params2: Parameters<ReturnType<typeof client.v1.creditmemos>['parts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.creditmemos>['parts']>['itemparts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/creditmemos/{creditMemoId}/parts/{partid}/itemparts',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1CreditmemosCreditMemoIdPartsPartidItempartsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.creditmemos>['parts']>['itemparts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.creditmemos>['parts']>['itemparts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.creditmemos>[0],
  params2: Parameters<ReturnType<typeof client.v1.creditmemos>['parts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.creditmemos>['parts']>['itemparts']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.creditmemos>['parts']>['itemparts']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CreditmemosCreditMemoIdPartsPartidItempartsQueryKey>
  >({
    queryKey: getV1CreditmemosCreditMemoIdPartsPartidItempartsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .creditmemos(params)
        .parts(params2)
        .itemparts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1CreditmemosCreditMemoIdPartsPartidItemparts<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.creditmemos>['parts']>['itemparts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.creditmemos>['parts']>['itemparts']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.creditmemos>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.creditmemos>['parts']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.creditmemos>['parts']>['itemparts']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CreditmemosCreditMemoIdPartsPartidItempartsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.creditmemos>['parts']>['itemparts']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1CreditmemosCreditMemoIdPartsPartidItempartsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getV1CreditmemosCreditMemoIdPartsPartidItempartsItempartidQueryKey(
  params: Parameters<typeof client.v1.creditmemos>[0],
  params2: Parameters<ReturnType<typeof client.v1.creditmemos>['parts']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.creditmemos>['parts']>['itemparts']
  >[0],
) {
  return [
    'v1',
    '/v1/creditmemos/{creditMemoId}/parts/{partid}/itemparts/{itempartid}',
    params,
    params2,
    params3,
  ] as const
}

export function getV1CreditmemosCreditMemoIdPartsPartidItempartsItempartidQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.creditmemos>['parts']>['itemparts']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.creditmemos>['parts']>['itemparts']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.creditmemos>[0],
  params2: Parameters<ReturnType<typeof client.v1.creditmemos>['parts']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.creditmemos>['parts']>['itemparts']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.creditmemos>['parts']>['itemparts']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.creditmemos>['parts']>['itemparts']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CreditmemosCreditMemoIdPartsPartidItempartsItempartidQueryKey>
  >({
    queryKey: getV1CreditmemosCreditMemoIdPartsPartidItempartsItempartidQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .creditmemos(params)
        .parts(params2)
        .itemparts(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1CreditmemosCreditMemoIdPartsPartidItempartsItempartid<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.creditmemos>['parts']>['itemparts']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.creditmemos>['parts']>['itemparts']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.creditmemos>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.creditmemos>['parts']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.v1.creditmemos>['parts']>['itemparts']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.creditmemos>['parts']>['itemparts']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CreditmemosCreditMemoIdPartsPartidItempartsItempartidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.creditmemos>['parts']>['itemparts']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1CreditmemosCreditMemoIdPartsPartidItempartsItempartidQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostV1CreditmemosCreditMemoIdPdfsMutationKey() {
  return ['v1', '/v1/creditmemos/{creditMemoId}/pdfs', 'POST'] as const
}

export function getPostV1CreditmemosCreditMemoIdPdfsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['pdfs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.creditmemos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['pdfs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.creditmemos>['pdfs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.creditmemos>['pdfs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CreditmemosCreditMemoIdPdfsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.creditmemos(params).pdfs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1CreditmemosCreditMemoIdPdfs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['pdfs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.creditmemos>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['pdfs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.creditmemos>['pdfs']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.creditmemos>['pdfs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1CreditmemosCreditMemoIdPdfsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1CreditmemosCreditMemoIdPostMutationKey() {
  return ['v1', '/v1/creditmemos/{creditMemoId}/post', 'PUT'] as const
}

export function getPutV1CreditmemosCreditMemoIdPostMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['post']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.creditmemos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['post']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.creditmemos>['post']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.creditmemos>['post']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1CreditmemosCreditMemoIdPostMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.creditmemos(params).post.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1CreditmemosCreditMemoIdPost<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['post']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.creditmemos>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['post']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.creditmemos>['post']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.creditmemos>['post']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1CreditmemosCreditMemoIdPostMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1CreditmemosCreditMemoIdTaxationitemsMutationKey() {
  return ['v1', '/v1/creditmemos/{creditMemoId}/taxationitems', 'POST'] as const
}

export function getPostV1CreditmemosCreditMemoIdTaxationitemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['taxationitems']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.creditmemos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['taxationitems']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.creditmemos>['taxationitems']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.creditmemos>['taxationitems']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CreditmemosCreditMemoIdTaxationitemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.creditmemos(params).taxationitems.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1CreditmemosCreditMemoIdTaxationitems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['taxationitems']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.creditmemos>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['taxationitems']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.creditmemos>['taxationitems']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.creditmemos>['taxationitems']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1CreditmemosCreditMemoIdTaxationitemsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1CreditmemosCreditMemoIdUnapplyMutationKey() {
  return ['v1', '/v1/creditmemos/{creditMemoId}/unapply', 'PUT'] as const
}

export function getPutV1CreditmemosCreditMemoIdUnapplyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['unapply']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.creditmemos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['unapply']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.creditmemos>['unapply']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.creditmemos>['unapply']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1CreditmemosCreditMemoIdUnapplyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.creditmemos(params).unapply.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1CreditmemosCreditMemoIdUnapply<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['unapply']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.creditmemos>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['unapply']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.creditmemos>['unapply']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.creditmemos>['unapply']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1CreditmemosCreditMemoIdUnapplyMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1CreditmemosCreditMemoIdUnpostMutationKey() {
  return ['v1', '/v1/creditmemos/{creditMemoId}/unpost', 'PUT'] as const
}

export function getPutV1CreditmemosCreditMemoIdUnpostMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['unpost']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.creditmemos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['unpost']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.creditmemos>['unpost']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.creditmemos>['unpost']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1CreditmemosCreditMemoIdUnpostMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.creditmemos(params).unpost.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1CreditmemosCreditMemoIdUnpost<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['unpost']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.creditmemos>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['unpost']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.creditmemos>['unpost']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.creditmemos>['unpost']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1CreditmemosCreditMemoIdUnpostMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1CreditmemosCreditmemoIdRefundsMutationKey() {
  return ['v1', '/v1/creditmemos/{creditmemoId}/refunds', 'POST'] as const
}

export function getPostV1CreditmemosCreditmemoIdRefundsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['refunds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.creditmemos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['refunds']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.creditmemos>['refunds']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.creditmemos>['refunds']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CreditmemosCreditmemoIdRefundsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.creditmemos(params).refunds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1CreditmemosCreditmemoIdRefunds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['refunds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.creditmemos>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.creditmemos>['refunds']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.creditmemos>['refunds']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.creditmemos>['refunds']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1CreditmemosCreditmemoIdRefundsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1CustomExchangeRatesCurrencyQueryKey(
  params: Parameters<(typeof client.v1)['custom-exchange-rates']>[0],
  options: Parameters<ReturnType<(typeof client.v1)['custom-exchange-rates']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/custom-exchange-rates/{currency}', params, keyArgs] as const
}

export function getV1CustomExchangeRatesCurrencyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['custom-exchange-rates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['custom-exchange-rates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['custom-exchange-rates']>[0],
  options: Parameters<ReturnType<(typeof client.v1)['custom-exchange-rates']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['custom-exchange-rates']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CustomExchangeRatesCurrencyQueryKey>
  >({
    queryKey: getV1CustomExchangeRatesCurrencyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['custom-exchange-rates'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1CustomExchangeRatesCurrency<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['custom-exchange-rates']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['custom-exchange-rates']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1)['custom-exchange-rates']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['custom-exchange-rates']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CustomExchangeRatesCurrencyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.v1)['custom-exchange-rates']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getV1CustomExchangeRatesCurrencyQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getV1DebitmemosQueryKey(options?: Parameters<typeof client.v1.debitmemos.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/debitmemos', keyArgs] as const
}

export function getV1DebitmemosQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.debitmemos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.debitmemos.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.debitmemos.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.debitmemos.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1DebitmemosQueryKey>
  >({
    queryKey: getV1DebitmemosQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.debitmemos.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1Debitmemos<
  TData = Extract<Awaited<ReturnType<typeof client.v1.debitmemos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.debitmemos.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.debitmemos.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1DebitmemosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.debitmemos.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1DebitmemosQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutV1DebitmemosMutationKey() {
  return ['v1', '/v1/debitmemos', 'PUT'] as const
}

export function getPutV1DebitmemosMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.debitmemos.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.debitmemos.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.debitmemos.put>[0]
      options?: Parameters<typeof client.v1.debitmemos.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1DebitmemosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.debitmemos.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1Debitmemos<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.debitmemos.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.debitmemos.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.debitmemos.put>[0]
          options?: Parameters<typeof client.v1.debitmemos.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1DebitmemosMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1DebitmemosMutationKey() {
  return ['v1', '/v1/debitmemos', 'POST'] as const
}

export function getPostV1DebitmemosMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.debitmemos.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.debitmemos.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.debitmemos.post>[0]
      options?: Parameters<typeof client.v1.debitmemos.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DebitmemosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.debitmemos.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1Debitmemos<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.debitmemos.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.debitmemos.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.debitmemos.post>[0]
          options?: Parameters<typeof client.v1.debitmemos.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1DebitmemosMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1DebitmemosDebitMemoIdQueryKey(
  params: Parameters<typeof client.v1.debitmemos>[0],
) {
  return ['v1', '/v1/debitmemos/{debitMemoId}', params] as const
}

export function getV1DebitmemosDebitMemoIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.debitmemos>[0],
  options?: Parameters<ReturnType<typeof client.v1.debitmemos>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DebitmemosDebitMemoIdQueryKey>
  >({
    queryKey: getV1DebitmemosDebitMemoIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .debitmemos(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1DebitmemosDebitMemoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.debitmemos>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DebitmemosDebitMemoIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.debitmemos>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1DebitmemosDebitMemoIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutV1DebitmemosDebitMemoIdMutationKey() {
  return ['v1', '/v1/debitmemos/{debitMemoId}', 'PUT'] as const
}

export function getPutV1DebitmemosDebitMemoIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.debitmemos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.debitmemos>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.debitmemos>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1DebitmemosDebitMemoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.debitmemos(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1DebitmemosDebitMemoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.debitmemos>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.debitmemos>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.debitmemos>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1DebitmemosDebitMemoIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteV1DebitmemosDebitMemoIdMutationKey() {
  return ['v1', '/v1/debitmemos/{debitMemoId}', 'DELETE'] as const
}

export function getDeleteV1DebitmemosDebitMemoIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.debitmemos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.debitmemos>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.debitmemos>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1DebitmemosDebitMemoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.debitmemos(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteV1DebitmemosDebitMemoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.debitmemos>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.debitmemos>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.debitmemos>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1DebitmemosDebitMemoIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1DebitmemosDebitMemoIdApplicationPartsQueryKey(
  params: Parameters<typeof client.v1.debitmemos>[0],
) {
  return ['v1', '/v1/debitmemos/{debitMemoId}/application-parts', params] as const
}

export function getV1DebitmemosDebitMemoIdApplicationPartsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['application-parts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.debitmemos>['application-parts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.debitmemos>[0],
  options?: Parameters<ReturnType<typeof client.v1.debitmemos>['application-parts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['application-parts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DebitmemosDebitMemoIdApplicationPartsQueryKey>
  >({
    queryKey: getV1DebitmemosDebitMemoIdApplicationPartsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .debitmemos(params)
        ['application-parts'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1DebitmemosDebitMemoIdApplicationParts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['application-parts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.debitmemos>['application-parts']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.debitmemos>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['application-parts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DebitmemosDebitMemoIdApplicationPartsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.debitmemos>['application-parts']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1DebitmemosDebitMemoIdApplicationPartsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutV1DebitmemosDebitMemoIdCancelMutationKey() {
  return ['v1', '/v1/debitmemos/{debitMemoId}/cancel', 'PUT'] as const
}

export function getPutV1DebitmemosDebitMemoIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.debitmemos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['cancel']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.debitmemos>['cancel']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.debitmemos>['cancel']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1DebitmemosDebitMemoIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.debitmemos(params).cancel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1DebitmemosDebitMemoIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.debitmemos>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['cancel']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.debitmemos>['cancel']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.debitmemos>['cancel']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1DebitmemosDebitMemoIdCancelMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1DebitmemosDebitMemoIdCollectMutationKey() {
  return ['v1', '/v1/debitmemos/{debitMemoId}/collect', 'POST'] as const
}

export function getPostV1DebitmemosDebitMemoIdCollectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['collect']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.debitmemos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['collect']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.debitmemos>['collect']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.debitmemos>['collect']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DebitmemosDebitMemoIdCollectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.debitmemos(params).collect.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1DebitmemosDebitMemoIdCollect<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['collect']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.debitmemos>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['collect']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.debitmemos>['collect']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.debitmemos>['collect']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1DebitmemosDebitMemoIdCollectMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1DebitmemosDebitMemoIdEmailsMutationKey() {
  return ['v1', '/v1/debitmemos/{debitMemoId}/emails', 'POST'] as const
}

export function getPostV1DebitmemosDebitMemoIdEmailsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['emails']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.debitmemos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['emails']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.debitmemos>['emails']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.debitmemos>['emails']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DebitmemosDebitMemoIdEmailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.debitmemos(params).emails.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1DebitmemosDebitMemoIdEmails<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['emails']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.debitmemos>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['emails']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.debitmemos>['emails']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.debitmemos>['emails']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1DebitmemosDebitMemoIdEmailsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1DebitmemosDebitMemoIdFilesMutationKey() {
  return ['v1', '/v1/debitmemos/{debitMemoId}/files', 'POST'] as const
}

export function getPostV1DebitmemosDebitMemoIdFilesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['files']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.debitmemos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['files']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.debitmemos>['files']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.debitmemos>['files']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DebitmemosDebitMemoIdFilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.debitmemos(params).files.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1DebitmemosDebitMemoIdFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['files']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.debitmemos>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['files']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.debitmemos>['files']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.debitmemos>['files']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1DebitmemosDebitMemoIdFilesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1DebitmemosDebitMemoIdItemsQueryKey(
  params: Parameters<typeof client.v1.debitmemos>[0],
  options?: Parameters<ReturnType<typeof client.v1.debitmemos>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/debitmemos/{debitMemoId}/items', params, keyArgs] as const
}

export function getV1DebitmemosDebitMemoIdItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.debitmemos>[0],
  options?: Parameters<ReturnType<typeof client.v1.debitmemos>['items']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DebitmemosDebitMemoIdItemsQueryKey>
  >({
    queryKey: getV1DebitmemosDebitMemoIdItemsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .debitmemos(params)
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1DebitmemosDebitMemoIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['items']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.debitmemos>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DebitmemosDebitMemoIdItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.debitmemos>['items']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1DebitmemosDebitMemoIdItemsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getV1DebitmemosDebitMemoIdItemsDmitemidQueryKey(
  params: Parameters<typeof client.v1.debitmemos>[0],
  params2: Parameters<ReturnType<typeof client.v1.debitmemos>['items']>[0],
) {
  return ['v1', '/v1/debitmemos/{debitMemoId}/items/{dmitemid}', params, params2] as const
}

export function getV1DebitmemosDebitMemoIdItemsDmitemidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.debitmemos>['items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.debitmemos>['items']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.debitmemos>[0],
  params2: Parameters<ReturnType<typeof client.v1.debitmemos>['items']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.debitmemos>['items']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.debitmemos>['items']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DebitmemosDebitMemoIdItemsDmitemidQueryKey>
  >({
    queryKey: getV1DebitmemosDebitMemoIdItemsDmitemidQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .debitmemos(params)
        .items(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1DebitmemosDebitMemoIdItemsDmitemid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.debitmemos>['items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.debitmemos>['items']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.debitmemos>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.debitmemos>['items']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.debitmemos>['items']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DebitmemosDebitMemoIdItemsDmitemidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.debitmemos>['items']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1DebitmemosDebitMemoIdItemsDmitemidQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getV1DebitmemosDebitMemoIdItemsDmitemidTaxationItemsQueryKey(
  params: Parameters<typeof client.v1.debitmemos>[0],
  params2: Parameters<ReturnType<typeof client.v1.debitmemos>['items']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.debitmemos>['items']>['taxation-items']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/debitmemos/{debitMemoId}/items/{dmitemid}/taxation-items',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1DebitmemosDebitMemoIdItemsDmitemidTaxationItemsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.debitmemos>['items']>['taxation-items']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.debitmemos>['items']>['taxation-items']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.debitmemos>[0],
  params2: Parameters<ReturnType<typeof client.v1.debitmemos>['items']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.debitmemos>['items']>['taxation-items']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.debitmemos>['items']>['taxation-items']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DebitmemosDebitMemoIdItemsDmitemidTaxationItemsQueryKey>
  >({
    queryKey: getV1DebitmemosDebitMemoIdItemsDmitemidTaxationItemsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .debitmemos(params)
        .items(params2)
        ['taxation-items'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1DebitmemosDebitMemoIdItemsDmitemidTaxationItems<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.debitmemos>['items']>['taxation-items']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.debitmemos>['items']>['taxation-items']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.debitmemos>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.debitmemos>['items']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.debitmemos>['items']>['taxation-items']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DebitmemosDebitMemoIdItemsDmitemidTaxationItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.debitmemos>['items']>['taxation-items']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1DebitmemosDebitMemoIdItemsDmitemidTaxationItemsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostV1DebitmemosDebitMemoIdPdfsMutationKey() {
  return ['v1', '/v1/debitmemos/{debitMemoId}/pdfs', 'POST'] as const
}

export function getPostV1DebitmemosDebitMemoIdPdfsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['pdfs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.debitmemos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['pdfs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.debitmemos>['pdfs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.debitmemos>['pdfs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DebitmemosDebitMemoIdPdfsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.debitmemos(params).pdfs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1DebitmemosDebitMemoIdPdfs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['pdfs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.debitmemos>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['pdfs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.debitmemos>['pdfs']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.debitmemos>['pdfs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1DebitmemosDebitMemoIdPdfsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1DebitmemosDebitMemoIdPostMutationKey() {
  return ['v1', '/v1/debitmemos/{debitMemoId}/post', 'PUT'] as const
}

export function getPutV1DebitmemosDebitMemoIdPostMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['post']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.debitmemos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['post']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.debitmemos>['post']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.debitmemos>['post']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1DebitmemosDebitMemoIdPostMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.debitmemos(params).post.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1DebitmemosDebitMemoIdPost<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['post']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.debitmemos>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['post']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.debitmemos>['post']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.debitmemos>['post']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1DebitmemosDebitMemoIdPostMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1DebitmemosDebitMemoIdTaxationitemsMutationKey() {
  return ['v1', '/v1/debitmemos/{debitMemoId}/taxationitems', 'POST'] as const
}

export function getPostV1DebitmemosDebitMemoIdTaxationitemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['taxationitems']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.debitmemos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['taxationitems']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.debitmemos>['taxationitems']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.debitmemos>['taxationitems']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DebitmemosDebitMemoIdTaxationitemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.debitmemos(params).taxationitems.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1DebitmemosDebitMemoIdTaxationitems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['taxationitems']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.debitmemos>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['taxationitems']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.debitmemos>['taxationitems']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.debitmemos>['taxationitems']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1DebitmemosDebitMemoIdTaxationitemsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1DebitmemosDebitMemoIdUnpostMutationKey() {
  return ['v1', '/v1/debitmemos/{debitMemoId}/unpost', 'PUT'] as const
}

export function getPutV1DebitmemosDebitMemoIdUnpostMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['unpost']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.debitmemos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['unpost']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.debitmemos>['unpost']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.debitmemos>['unpost']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1DebitmemosDebitMemoIdUnpostMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.debitmemos(params).unpost.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1DebitmemosDebitMemoIdUnpost<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['unpost']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.debitmemos>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.debitmemos>['unpost']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.debitmemos>['unpost']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.debitmemos>['unpost']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1DebitmemosDebitMemoIdUnpostMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1DescribeObjectQueryKey(params: Parameters<typeof client.v1.describe>[0]) {
  return ['v1', '/v1/describe/{object}', params] as const
}

export function getV1DescribeObjectQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.describe>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.describe>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.describe>[0],
  options?: Parameters<ReturnType<typeof client.v1.describe>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.describe>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DescribeObjectQueryKey>
  >({
    queryKey: getV1DescribeObjectQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .describe(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1DescribeObject<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.describe>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.describe>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.describe>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.describe>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DescribeObjectQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.describe>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1DescribeObjectQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostV1DocumentPropertiesMutationKey() {
  return ['v1', '/v1/document-properties', 'POST'] as const
}

export function getPostV1DocumentPropertiesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['document-properties']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['document-properties']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['document-properties']['post']>[0]
      options?: Parameters<(typeof client.v1)['document-properties']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DocumentPropertiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['document-properties'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1DocumentProperties<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['document-properties']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['document-properties']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['document-properties']['post']>[0]
          options?: Parameters<(typeof client.v1)['document-properties']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1DocumentPropertiesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1DocumentPropertiesDocumentPropertiesIdMutationKey() {
  return ['v1', '/v1/document-properties/{documentPropertiesId}', 'PUT'] as const
}

export function getPutV1DocumentPropertiesDocumentPropertiesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['document-properties']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['document-properties']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['document-properties']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1)['document-properties']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['document-properties']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1DocumentPropertiesDocumentPropertiesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['document-properties'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1DocumentPropertiesDocumentPropertiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['document-properties']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['document-properties']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['document-properties']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v1)['document-properties']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.v1)['document-properties']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1DocumentPropertiesDocumentPropertiesIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteV1DocumentPropertiesDocumentPropertiesIdMutationKey() {
  return ['v1', '/v1/document-properties/{documentPropertiesId}', 'DELETE'] as const
}

export function getDeleteV1DocumentPropertiesDocumentPropertiesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['document-properties']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['document-properties']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['document-properties']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1)['document-properties']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['document-properties']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1DocumentPropertiesDocumentPropertiesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['document-properties'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteV1DocumentPropertiesDocumentPropertiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['document-properties']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['document-properties']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['document-properties']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v1)['document-properties']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.v1)['document-properties']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1DocumentPropertiesDocumentPropertiesIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1DocumentPropertiesDocumentTypeDocumentIdQueryKey(
  params: Parameters<(typeof client.v1)['document-properties']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['document-properties']>>[0],
) {
  return ['v1', '/v1/document-properties/{documentType}/{documentId}', params, params2] as const
}

export function getV1DocumentPropertiesDocumentTypeDocumentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v1)['document-properties']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v1)['document-properties']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['document-properties']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['document-properties']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client.v1)['document-properties']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v1)['document-properties']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DocumentPropertiesDocumentTypeDocumentIdQueryKey>
  >({
    queryKey: getV1DocumentPropertiesDocumentTypeDocumentIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['document-properties'](params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1DocumentPropertiesDocumentTypeDocumentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v1)['document-properties']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v1)['document-properties']>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1)['document-properties']>[0],
  params2: () => Parameters<ReturnType<(typeof client.v1)['document-properties']>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client.v1)['document-properties']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DocumentPropertiesDocumentTypeDocumentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v1)['document-properties']>>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1DocumentPropertiesDocumentTypeDocumentIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getV1EntitiesQueryKey(options?: Parameters<typeof client.v1.entities.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/entities', keyArgs] as const
}

export function getV1EntitiesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.entities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.entities.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.entities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.entities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1EntitiesQueryKey>
  >({
    queryKey: getV1EntitiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.entities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1Entities<
  TData = Extract<Awaited<ReturnType<typeof client.v1.entities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.entities.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.entities.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1EntitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.entities.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1EntitiesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostV1EntitiesMutationKey() {
  return ['v1', '/v1/entities', 'POST'] as const
}

export function getPostV1EntitiesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.entities.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.entities.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.entities.post>[0]
      options?: Parameters<typeof client.v1.entities.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1EntitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.entities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1Entities<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.entities.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.entities.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.entities.post>[0]
          options?: Parameters<typeof client.v1.entities.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1EntitiesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1EntitiesIdQueryKey(params: Parameters<typeof client.v1.entities>[0]) {
  return ['v1', '/v1/entities/{id}', params] as const
}

export function getV1EntitiesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.entities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.entities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.entities>[0],
  options?: Parameters<ReturnType<typeof client.v1.entities>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.entities>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1EntitiesIdQueryKey>
  >({
    queryKey: getV1EntitiesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .entities(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1EntitiesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.entities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.entities>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.entities>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.entities>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1EntitiesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.entities>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1EntitiesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutV1EntitiesIdMutationKey() {
  return ['v1', '/v1/entities/{id}', 'PUT'] as const
}

export function getPutV1EntitiesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.entities>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.entities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.entities>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.entities>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.entities>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1EntitiesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.entities(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1EntitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.entities>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.entities>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.entities>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.entities>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.entities>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1EntitiesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteV1EntitiesIdMutationKey() {
  return ['v1', '/v1/entities/{id}', 'DELETE'] as const
}

export function getDeleteV1EntitiesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.entities>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.entities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.entities>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.entities>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.entities>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1EntitiesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.entities(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteV1EntitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.entities>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.entities>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.entities>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.entities>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.entities>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1EntitiesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1EntitiesIdProvisionMutationKey() {
  return ['v1', '/v1/entities/{id}/provision', 'PUT'] as const
}

export function getPutV1EntitiesIdProvisionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.entities>['provision']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.entities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.entities>['provision']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.entities>['provision']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.entities>['provision']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1EntitiesIdProvisionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.entities(params).provision.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1EntitiesIdProvision<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.entities>['provision']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.entities>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.entities>['provision']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.entities>['provision']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.entities>['provision']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1EntitiesIdProvisionMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1EntityConnectionsQueryKey(
  options?: Parameters<(typeof client.v1)['entity-connections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/entity-connections', keyArgs] as const
}

export function getV1EntityConnectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['entity-connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['entity-connections']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1)['entity-connections']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['entity-connections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1EntityConnectionsQueryKey>
  >({
    queryKey: getV1EntityConnectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['entity-connections'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1EntityConnections<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['entity-connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['entity-connections']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['entity-connections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1EntityConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['entity-connections']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1EntityConnectionsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostV1EntityConnectionsMutationKey() {
  return ['v1', '/v1/entity-connections', 'POST'] as const
}

export function getPostV1EntityConnectionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['entity-connections']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['entity-connections']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['entity-connections']['post']>[0]
      options?: Parameters<(typeof client.v1)['entity-connections']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1EntityConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['entity-connections'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1EntityConnections<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['entity-connections']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['entity-connections']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['entity-connections']['post']>[0]
          options?: Parameters<(typeof client.v1)['entity-connections']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1EntityConnectionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1EntityConnectionsConnectionIdAcceptMutationKey() {
  return ['v1', '/v1/entity-connections/{connection-id}/accept', 'PUT'] as const
}

export function getPutV1EntityConnectionsConnectionIdAcceptMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['entity-connections']>['accept']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['entity-connections']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['entity-connections']>['accept']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1)['entity-connections']>['accept']['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['entity-connections']>['accept']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1EntityConnectionsConnectionIdAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['entity-connections'](params).accept.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1EntityConnectionsConnectionIdAccept<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['entity-connections']>['accept']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['entity-connections']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1)['entity-connections']>['accept']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v1)['entity-connections']>['accept']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1)['entity-connections']>['accept']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1EntityConnectionsConnectionIdAcceptMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1EntityConnectionsConnectionIdDenyMutationKey() {
  return ['v1', '/v1/entity-connections/{connection-id}/deny', 'PUT'] as const
}

export function getPutV1EntityConnectionsConnectionIdDenyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['entity-connections']>['deny']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['entity-connections']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['entity-connections']>['deny']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1)['entity-connections']>['deny']['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['entity-connections']>['deny']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1EntityConnectionsConnectionIdDenyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['entity-connections'](params).deny.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1EntityConnectionsConnectionIdDeny<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['entity-connections']>['deny']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['entity-connections']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['entity-connections']>['deny']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v1)['entity-connections']>['deny']['put']>[0]
          options?: Parameters<
            ReturnType<(typeof client.v1)['entity-connections']>['deny']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1EntityConnectionsConnectionIdDenyMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1EntityConnectionsConnectionIdDisconnectMutationKey() {
  return ['v1', '/v1/entity-connections/{connection-id}/disconnect', 'PUT'] as const
}

export function getPutV1EntityConnectionsConnectionIdDisconnectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['entity-connections']>['disconnect']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['entity-connections']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1)['entity-connections']>['disconnect']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v1)['entity-connections']>['disconnect']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1)['entity-connections']>['disconnect']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1EntityConnectionsConnectionIdDisconnectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['entity-connections'](params).disconnect.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1EntityConnectionsConnectionIdDisconnect<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['entity-connections']>['disconnect']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['entity-connections']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1)['entity-connections']>['disconnect']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v1)['entity-connections']>['disconnect']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1)['entity-connections']>['disconnect']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1EntityConnectionsConnectionIdDisconnectMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1FilesFileIdQueryKey(params: Parameters<typeof client.v1.files>[0]) {
  return ['v1', '/v1/files/{file-id}', params] as const
}

export function getV1FilesFileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.files>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.files>[0],
  options?: Parameters<ReturnType<typeof client.v1.files>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.files>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1FilesFileIdQueryKey>
  >({
    queryKey: getV1FilesFileIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .files(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1FilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.files>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.files>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v1.files>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.files>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1FilesFileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.files>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1FilesFileIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostV1GatewaySettlementPaymentsPaymentIdChargebackMutationKey() {
  return ['v1', '/v1/gateway-settlement/payments/{payment-id}/chargeback', 'POST'] as const
}

export function getPostV1GatewaySettlementPaymentsPaymentIdChargebackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1)['gateway-settlement']['payments']>['chargeback']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['gateway-settlement']['payments']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v1)['gateway-settlement']['payments']>['chargeback']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1)['gateway-settlement']['payments']>['chargeback']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1)['gateway-settlement']['payments']>['chargeback']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1GatewaySettlementPaymentsPaymentIdChargebackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['gateway-settlement']
        .payments(params)
        .chargeback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1GatewaySettlementPaymentsPaymentIdChargeback<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1)['gateway-settlement']['payments']>['chargeback']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['gateway-settlement']['payments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1)['gateway-settlement']['payments']>['chargeback']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1)['gateway-settlement']['payments']>['chargeback']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1)['gateway-settlement']['payments']>['chargeback']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1GatewaySettlementPaymentsPaymentIdChargebackMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1GatewaySettlementPaymentsPaymentIdRejectMutationKey() {
  return ['v1', '/v1/gateway-settlement/payments/{payment-id}/reject', 'POST'] as const
}

export function getPostV1GatewaySettlementPaymentsPaymentIdRejectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['gateway-settlement']['payments']>['reject']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['gateway-settlement']['payments']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v1)['gateway-settlement']['payments']>['reject']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1)['gateway-settlement']['payments']>['reject']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1)['gateway-settlement']['payments']>['reject']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1GatewaySettlementPaymentsPaymentIdRejectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['gateway-settlement']
        .payments(params)
        .reject.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1GatewaySettlementPaymentsPaymentIdReject<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['gateway-settlement']['payments']>['reject']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['gateway-settlement']['payments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1)['gateway-settlement']['payments']>['reject']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1)['gateway-settlement']['payments']>['reject']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1)['gateway-settlement']['payments']>['reject']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1GatewaySettlementPaymentsPaymentIdRejectMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1GatewaySettlementPaymentsPaymentIdSettleMutationKey() {
  return ['v1', '/v1/gateway-settlement/payments/{payment-id}/settle', 'POST'] as const
}

export function getPostV1GatewaySettlementPaymentsPaymentIdSettleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['gateway-settlement']['payments']>['settle']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['gateway-settlement']['payments']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v1)['gateway-settlement']['payments']>['settle']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1)['gateway-settlement']['payments']>['settle']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1)['gateway-settlement']['payments']>['settle']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1GatewaySettlementPaymentsPaymentIdSettleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['gateway-settlement']
        .payments(params)
        .settle.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1GatewaySettlementPaymentsPaymentIdSettle<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['gateway-settlement']['payments']>['settle']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['gateway-settlement']['payments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1)['gateway-settlement']['payments']>['settle']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1)['gateway-settlement']['payments']>['settle']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1)['gateway-settlement']['payments']>['settle']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1GatewaySettlementPaymentsPaymentIdSettleMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1HmacSignaturesMutationKey() {
  return ['v1', '/v1/hmac-signatures', 'POST'] as const
}

export function getPostV1HmacSignaturesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['hmac-signatures']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['hmac-signatures']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['hmac-signatures']['post']>[0]
      options?: Parameters<(typeof client.v1)['hmac-signatures']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1HmacSignaturesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['hmac-signatures'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1HmacSignatures<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['hmac-signatures']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['hmac-signatures']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['hmac-signatures']['post']>[0]
          options?: Parameters<(typeof client.v1)['hmac-signatures']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1HmacSignaturesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1HostedpagesQueryKey(
  options?: Parameters<typeof client.v1.hostedpages.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/hostedpages', keyArgs] as const
}

export function getV1HostedpagesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.hostedpages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.hostedpages.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.hostedpages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.hostedpages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1HostedpagesQueryKey>
  >({
    queryKey: getV1HostedpagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.hostedpages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1Hostedpages<
  TData = Extract<Awaited<ReturnType<typeof client.v1.hostedpages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.hostedpages.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.hostedpages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1HostedpagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.hostedpages.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1HostedpagesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutV1InvoicesMutationKey() {
  return ['v1', '/v1/invoices', 'PUT'] as const
}

export function getPutV1InvoicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.invoices.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.invoices.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.invoices.put>[0]
      options?: Parameters<typeof client.v1.invoices.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1InvoicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.invoices.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1Invoices<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.invoices.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.invoices.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.invoices.put>[0]
          options?: Parameters<typeof client.v1.invoices.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1InvoicesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1InvoicesMutationKey() {
  return ['v1', '/v1/invoices', 'POST'] as const
}

export function getPostV1InvoicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.invoices.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.invoices.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.invoices.post>[0]
      options?: Parameters<typeof client.v1.invoices.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1InvoicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.invoices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1Invoices<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.invoices.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.invoices.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.invoices.post>[0]
          options?: Parameters<typeof client.v1.invoices.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1InvoicesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1InvoicesInvoiceIdMutationKey() {
  return ['v1', '/v1/invoices/{invoiceId}', 'PUT'] as const
}

export function getPutV1InvoicesInvoiceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.invoices>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.invoices>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1InvoicesInvoiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.invoices(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1InvoicesInvoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.invoices>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.invoices>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.invoices>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1InvoicesInvoiceIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1InvoicesInvoiceIdApplicationPartsQueryKey(
  params: Parameters<typeof client.v1.invoices>[0],
) {
  return ['v1', '/v1/invoices/{invoiceId}/application-parts', params] as const
}

export function getV1InvoicesInvoiceIdApplicationPartsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['application-parts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['application-parts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.invoices>[0],
  options?: Parameters<ReturnType<typeof client.v1.invoices>['application-parts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['application-parts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1InvoicesInvoiceIdApplicationPartsQueryKey>
  >({
    queryKey: getV1InvoicesInvoiceIdApplicationPartsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .invoices(params)
        ['application-parts'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1InvoicesInvoiceIdApplicationParts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['application-parts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['application-parts']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.invoices>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['application-parts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1InvoicesInvoiceIdApplicationPartsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.invoices>['application-parts']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1InvoicesInvoiceIdApplicationPartsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostV1InvoicesInvoiceIdCreditmemosMutationKey() {
  return ['v1', '/v1/invoices/{invoiceId}/creditmemos', 'POST'] as const
}

export function getPostV1InvoicesInvoiceIdCreditmemosMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['creditmemos']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['creditmemos']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.invoices>['creditmemos']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.invoices>['creditmemos']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1InvoicesInvoiceIdCreditmemosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.invoices(params).creditmemos.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1InvoicesInvoiceIdCreditmemos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['creditmemos']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.invoices>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['creditmemos']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.invoices>['creditmemos']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.invoices>['creditmemos']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1InvoicesInvoiceIdCreditmemosMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1InvoicesInvoiceIdDebitmemosMutationKey() {
  return ['v1', '/v1/invoices/{invoiceId}/debitmemos', 'POST'] as const
}

export function getPostV1InvoicesInvoiceIdDebitmemosMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['debitmemos']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['debitmemos']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.invoices>['debitmemos']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.invoices>['debitmemos']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1InvoicesInvoiceIdDebitmemosMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.invoices(params).debitmemos.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1InvoicesInvoiceIdDebitmemos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['debitmemos']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.invoices>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['debitmemos']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.invoices>['debitmemos']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.invoices>['debitmemos']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1InvoicesInvoiceIdDebitmemosMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1InvoicesInvoiceIdEmailsMutationKey() {
  return ['v1', '/v1/invoices/{invoiceId}/emails', 'POST'] as const
}

export function getPostV1InvoicesInvoiceIdEmailsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['emails']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['emails']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.invoices>['emails']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.invoices>['emails']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1InvoicesInvoiceIdEmailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.invoices(params).emails.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1InvoicesInvoiceIdEmails<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['emails']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.invoices>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['emails']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.invoices>['emails']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.invoices>['emails']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1InvoicesInvoiceIdEmailsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1InvoicesInvoiceIdFilesQueryKey(
  params: Parameters<typeof client.v1.invoices>[0],
  options?: Parameters<ReturnType<typeof client.v1.invoices>['files']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/invoices/{invoiceId}/files', params, keyArgs] as const
}

export function getV1InvoicesInvoiceIdFilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.invoices>[0],
  options?: Parameters<ReturnType<typeof client.v1.invoices>['files']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['files']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1InvoicesInvoiceIdFilesQueryKey>
  >({
    queryKey: getV1InvoicesInvoiceIdFilesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .invoices(params)
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1InvoicesInvoiceIdFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['files']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.invoices>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['files']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1InvoicesInvoiceIdFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.invoices>['files']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1InvoicesInvoiceIdFilesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostV1InvoicesInvoiceIdFilesMutationKey() {
  return ['v1', '/v1/invoices/{invoiceId}/files', 'POST'] as const
}

export function getPostV1InvoicesInvoiceIdFilesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['files']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['files']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.invoices>['files']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.invoices>['files']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1InvoicesInvoiceIdFilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.invoices(params).files.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1InvoicesInvoiceIdFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['files']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.invoices>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['files']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.invoices>['files']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.invoices>['files']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1InvoicesInvoiceIdFilesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1InvoicesInvoiceIdItemsQueryKey(
  params: Parameters<typeof client.v1.invoices>[0],
  options?: Parameters<ReturnType<typeof client.v1.invoices>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/invoices/{invoiceId}/items', params, keyArgs] as const
}

export function getV1InvoicesInvoiceIdItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.invoices>[0],
  options?: Parameters<ReturnType<typeof client.v1.invoices>['items']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1InvoicesInvoiceIdItemsQueryKey>
  >({
    queryKey: getV1InvoicesInvoiceIdItemsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .invoices(params)
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1InvoicesInvoiceIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['items']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.invoices>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1InvoicesInvoiceIdItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.invoices>['items']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1InvoicesInvoiceIdItemsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getV1InvoicesInvoiceIdItemsItemIdTaxationItemsQueryKey(
  params: Parameters<typeof client.v1.invoices>[0],
  params2: Parameters<ReturnType<typeof client.v1.invoices>['items']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.invoices>['items']>['taxation-items']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/invoices/{invoiceId}/items/{itemId}/taxation-items',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1InvoicesInvoiceIdItemsItemIdTaxationItemsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.invoices>['items']>['taxation-items']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.invoices>['items']>['taxation-items']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.invoices>[0],
  params2: Parameters<ReturnType<typeof client.v1.invoices>['items']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.invoices>['items']>['taxation-items']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.invoices>['items']>['taxation-items']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1InvoicesInvoiceIdItemsItemIdTaxationItemsQueryKey>
  >({
    queryKey: getV1InvoicesInvoiceIdItemsItemIdTaxationItemsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .invoices(params)
        .items(params2)
        ['taxation-items'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1InvoicesInvoiceIdItemsItemIdTaxationItems<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.invoices>['items']>['taxation-items']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.invoices>['items']>['taxation-items']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.invoices>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.invoices>['items']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.invoices>['items']>['taxation-items']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1InvoicesInvoiceIdItemsItemIdTaxationItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.invoices>['items']>['taxation-items']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1InvoicesInvoiceIdItemsItemIdTaxationItemsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutV1InvoicesInvoiceIdReverseMutationKey() {
  return ['v1', '/v1/invoices/{invoiceId}/reverse', 'PUT'] as const
}

export function getPutV1InvoicesInvoiceIdReverseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['reverse']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['reverse']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.invoices>['reverse']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.invoices>['reverse']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1InvoicesInvoiceIdReverseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.invoices(params).reverse.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1InvoicesInvoiceIdReverse<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['reverse']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.invoices>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['reverse']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.invoices>['reverse']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.invoices>['reverse']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1InvoicesInvoiceIdReverseMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1InvoicesInvoiceIdWriteOffMutationKey() {
  return ['v1', '/v1/invoices/{invoiceId}/write-off', 'PUT'] as const
}

export function getPutV1InvoicesInvoiceIdWriteOffMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['write-off']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['write-off']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.invoices>['write-off']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.invoices>['write-off']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1InvoicesInvoiceIdWriteOffMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.invoices(params)['write-off'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1InvoicesInvoiceIdWriteOff<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['write-off']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.invoices>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.invoices>['write-off']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.invoices>['write-off']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.invoices>['write-off']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1InvoicesInvoiceIdWriteOffMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1JournalEntriesMutationKey() {
  return ['v1', '/v1/journal-entries', 'POST'] as const
}

export function getPostV1JournalEntriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['journal-entries']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['journal-entries']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['journal-entries']['post']>[0]
      options?: Parameters<(typeof client.v1)['journal-entries']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1JournalEntriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['journal-entries'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1JournalEntries<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['journal-entries']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['journal-entries']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['journal-entries']['post']>[0]
          options?: Parameters<(typeof client.v1)['journal-entries']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1JournalEntriesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1JournalEntriesJournalRunsJrNumberQueryKey(
  params: Parameters<(typeof client.v1)['journal-entries']['journal-runs']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['journal-entries']['journal-runs']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/journal-entries/journal-runs/{jr-number}', params, keyArgs] as const
}

export function getV1JournalEntriesJournalRunsJrNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['journal-entries']['journal-runs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['journal-entries']['journal-runs']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['journal-entries']['journal-runs']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['journal-entries']['journal-runs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['journal-entries']['journal-runs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1JournalEntriesJournalRunsJrNumberQueryKey>
  >({
    queryKey: getV1JournalEntriesJournalRunsJrNumberQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['journal-entries']
        ['journal-runs'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1JournalEntriesJournalRunsJrNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['journal-entries']['journal-runs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['journal-entries']['journal-runs']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1)['journal-entries']['journal-runs']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1)['journal-entries']['journal-runs']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1JournalEntriesJournalRunsJrNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1)['journal-entries']['journal-runs']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1JournalEntriesJournalRunsJrNumberQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getV1JournalEntriesJeNumberQueryKey(
  params: Parameters<(typeof client.v1)['journal-entries']>[0],
) {
  return ['v1', '/v1/journal-entries/{je-number}', params] as const
}

export function getV1JournalEntriesJeNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['journal-entries']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['journal-entries']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['journal-entries']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['journal-entries']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['journal-entries']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1JournalEntriesJeNumberQueryKey>
  >({
    queryKey: getV1JournalEntriesJeNumberQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['journal-entries'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1JournalEntriesJeNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['journal-entries']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['journal-entries']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1)['journal-entries']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['journal-entries']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1JournalEntriesJeNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['journal-entries']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1JournalEntriesJeNumberQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteV1JournalEntriesJeNumberMutationKey() {
  return ['v1', '/v1/journal-entries/{je-number}', 'DELETE'] as const
}

export function getDeleteV1JournalEntriesJeNumberMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['journal-entries']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['journal-entries']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['journal-entries']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1)['journal-entries']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['journal-entries']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1JournalEntriesJeNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['journal-entries'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteV1JournalEntriesJeNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['journal-entries']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['journal-entries']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['journal-entries']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v1)['journal-entries']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.v1)['journal-entries']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1JournalEntriesJeNumberMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1JournalEntriesJeNumberBasicInformationMutationKey() {
  return ['v1', '/v1/journal-entries/{je-number}/basic-information', 'PUT'] as const
}

export function getPutV1JournalEntriesJeNumberBasicInformationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['journal-entries']>['basic-information']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['journal-entries']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1)['journal-entries']>['basic-information']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1)['journal-entries']>['basic-information']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1)['journal-entries']>['basic-information']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1JournalEntriesJeNumberBasicInformationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['journal-entries'](params)['basic-information'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1JournalEntriesJeNumberBasicInformation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['journal-entries']>['basic-information']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['journal-entries']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1)['journal-entries']>['basic-information']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1)['journal-entries']>['basic-information']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1)['journal-entries']>['basic-information']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1JournalEntriesJeNumberBasicInformationMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1JournalEntriesJeNumberCancelMutationKey() {
  return ['v1', '/v1/journal-entries/{je-number}/cancel', 'PUT'] as const
}

export function getPutV1JournalEntriesJeNumberCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['journal-entries']>['cancel']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['journal-entries']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['journal-entries']>['cancel']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1)['journal-entries']>['cancel']['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['journal-entries']>['cancel']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1JournalEntriesJeNumberCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['journal-entries'](params).cancel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1JournalEntriesJeNumberCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['journal-entries']>['cancel']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['journal-entries']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['journal-entries']>['cancel']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v1)['journal-entries']>['cancel']['put']>[0]
          options?: Parameters<
            ReturnType<(typeof client.v1)['journal-entries']>['cancel']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1JournalEntriesJeNumberCancelMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1JournalRunsMutationKey() {
  return ['v1', '/v1/journal-runs', 'POST'] as const
}

export function getPostV1JournalRunsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['journal-runs']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['journal-runs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['journal-runs']['post']>[0]
      options?: Parameters<(typeof client.v1)['journal-runs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1JournalRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['journal-runs'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1JournalRuns<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['journal-runs']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['journal-runs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['journal-runs']['post']>[0]
          options?: Parameters<(typeof client.v1)['journal-runs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1JournalRunsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1JournalRunsJrNumberQueryKey(
  params: Parameters<(typeof client.v1)['journal-runs']>[0],
) {
  return ['v1', '/v1/journal-runs/{jr-number}', params] as const
}

export function getV1JournalRunsJrNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['journal-runs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['journal-runs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['journal-runs']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['journal-runs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['journal-runs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1JournalRunsJrNumberQueryKey>
  >({
    queryKey: getV1JournalRunsJrNumberQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['journal-runs'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1JournalRunsJrNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['journal-runs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['journal-runs']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1)['journal-runs']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['journal-runs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1JournalRunsJrNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['journal-runs']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1JournalRunsJrNumberQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteV1JournalRunsJrNumberMutationKey() {
  return ['v1', '/v1/journal-runs/{jr-number}', 'DELETE'] as const
}

export function getDeleteV1JournalRunsJrNumberMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['journal-runs']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['journal-runs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['journal-runs']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1)['journal-runs']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['journal-runs']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1JournalRunsJrNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['journal-runs'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteV1JournalRunsJrNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['journal-runs']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['journal-runs']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['journal-runs']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v1)['journal-runs']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.v1)['journal-runs']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1JournalRunsJrNumberMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1JournalRunsJrNumberCancelMutationKey() {
  return ['v1', '/v1/journal-runs/{jr-number}/cancel', 'PUT'] as const
}

export function getPutV1JournalRunsJrNumberCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['journal-runs']>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['journal-runs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['journal-runs']>['cancel']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1)['journal-runs']>['cancel']['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['journal-runs']>['cancel']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1JournalRunsJrNumberCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['journal-runs'](params).cancel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1JournalRunsJrNumberCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['journal-runs']>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['journal-runs']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['journal-runs']>['cancel']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v1)['journal-runs']>['cancel']['put']>[0]
          options?: Parameters<ReturnType<(typeof client.v1)['journal-runs']>['cancel']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1JournalRunsJrNumberCancelMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1NotificationHistoryCalloutQueryKey(
  options?: Parameters<(typeof client.v1)['notification-history']['callout']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/notification-history/callout', keyArgs] as const
}

export function getV1NotificationHistoryCalloutQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['notification-history']['callout']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['notification-history']['callout']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1)['notification-history']['callout']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['notification-history']['callout']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1NotificationHistoryCalloutQueryKey>
  >({
    queryKey: getV1NotificationHistoryCalloutQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['notification-history'].callout.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1NotificationHistoryCallout<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['notification-history']['callout']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['notification-history']['callout']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['notification-history']['callout']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1NotificationHistoryCalloutQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['notification-history']['callout']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1NotificationHistoryCalloutQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getV1NotificationHistoryEmailQueryKey(
  options?: Parameters<(typeof client.v1)['notification-history']['email']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/notification-history/email', keyArgs] as const
}

export function getV1NotificationHistoryEmailQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['notification-history']['email']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['notification-history']['email']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1)['notification-history']['email']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['notification-history']['email']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1NotificationHistoryEmailQueryKey>
  >({
    queryKey: getV1NotificationHistoryEmailQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['notification-history'].email.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1NotificationHistoryEmail<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['notification-history']['email']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['notification-history']['email']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['notification-history']['email']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1NotificationHistoryEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['notification-history']['email']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1NotificationHistoryEmailQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostV1ObjectAccountMutationKey() {
  return ['v1', '/v1/object/account', 'POST'] as const
}

export function getPostV1ObjectAccountMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.object.account.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.object.account.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.object.account.post>[0]
      options?: Parameters<typeof client.v1.object.account.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObjectAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object.account.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1ObjectAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.object.account.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.object.account.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.object.account.post>[0]
          options?: Parameters<typeof client.v1.object.account.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1ObjectAccountMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1ObjectAccountIdQueryKey(
  params: Parameters<typeof client.v1.object.account>[0],
  options?: Parameters<ReturnType<typeof client.v1.object.account>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/object/account/{id}', params, keyArgs] as const
}

export function getV1ObjectAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.account>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.account>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.object.account>[0],
  options?: Parameters<ReturnType<typeof client.v1.object.account>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.object.account>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObjectAccountIdQueryKey>
  >({
    queryKey: getV1ObjectAccountIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.object
        .account(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1ObjectAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.account>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.account>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.object.account>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.object.account>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObjectAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.object.account>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ObjectAccountIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutV1ObjectAccountIdMutationKey() {
  return ['v1', '/v1/object/account/{id}', 'PUT'] as const
}

export function getPutV1ObjectAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.account>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.object.account>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.object.account>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.object.account>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.object.account>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ObjectAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object.account(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1ObjectAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.account>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.object.account>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.object.account>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.object.account>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.object.account>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1ObjectAccountIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteV1ObjectAccountIdMutationKey() {
  return ['v1', '/v1/object/account/{id}', 'DELETE'] as const
}

export function getDeleteV1ObjectAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.account>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.object.account>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.object.account>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.object.account>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.object.account>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ObjectAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object.account(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteV1ObjectAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.account>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.object.account>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.object.account>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.object.account>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.object.account>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1ObjectAccountIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1ObjectAmendmentIdQueryKey(
  params: Parameters<typeof client.v1.object.amendment>[0],
  options?: Parameters<ReturnType<typeof client.v1.object.amendment>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/object/amendment/{id}', params, keyArgs] as const
}

export function getV1ObjectAmendmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.amendment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.amendment>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.object.amendment>[0],
  options?: Parameters<ReturnType<typeof client.v1.object.amendment>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.object.amendment>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObjectAmendmentIdQueryKey>
  >({
    queryKey: getV1ObjectAmendmentIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.object
        .amendment(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1ObjectAmendmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.amendment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.amendment>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.object.amendment>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.object.amendment>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObjectAmendmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.object.amendment>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ObjectAmendmentIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutV1ObjectAmendmentIdMutationKey() {
  return ['v1', '/v1/object/amendment/{id}', 'PUT'] as const
}

export function getPutV1ObjectAmendmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.amendment>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.object.amendment>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.object.amendment>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.object.amendment>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.object.amendment>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ObjectAmendmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object.amendment(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1ObjectAmendmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.amendment>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.object.amendment>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.object.amendment>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.object.amendment>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.object.amendment>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1ObjectAmendmentIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteV1ObjectAmendmentIdMutationKey() {
  return ['v1', '/v1/object/amendment/{id}', 'DELETE'] as const
}

export function getDeleteV1ObjectAmendmentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.amendment>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.object.amendment>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.object.amendment>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.object.amendment>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.object.amendment>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ObjectAmendmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object.amendment(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteV1ObjectAmendmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.amendment>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.object.amendment>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.object.amendment>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.object.amendment>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.object.amendment>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1ObjectAmendmentIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1ObjectBillRunMutationKey() {
  return ['v1', '/v1/object/bill-run', 'POST'] as const
}

export function getPostV1ObjectBillRunMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.object)['bill-run']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.object)['bill-run']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.object)['bill-run']['post']>[0]
      options?: Parameters<(typeof client.v1.object)['bill-run']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObjectBillRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object['bill-run'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1ObjectBillRun<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.object)['bill-run']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.object)['bill-run']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.object)['bill-run']['post']>[0]
          options?: Parameters<(typeof client.v1.object)['bill-run']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1ObjectBillRunMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1ObjectBillRunIdQueryKey(
  params: Parameters<(typeof client.v1.object)['bill-run']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.object)['bill-run']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/object/bill-run/{id}', params, keyArgs] as const
}

export function getV1ObjectBillRunIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['bill-run']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['bill-run']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.object)['bill-run']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.object)['bill-run']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.object)['bill-run']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObjectBillRunIdQueryKey>
  >({
    queryKey: getV1ObjectBillRunIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.object['bill-run'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1ObjectBillRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['bill-run']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['bill-run']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1.object)['bill-run']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.object)['bill-run']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObjectBillRunIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.object)['bill-run']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ObjectBillRunIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutV1ObjectBillRunIdMutationKey() {
  return ['v1', '/v1/object/bill-run/{id}', 'PUT'] as const
}

export function getPutV1ObjectBillRunIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['bill-run']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.object)['bill-run']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.object)['bill-run']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1.object)['bill-run']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v1.object)['bill-run']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ObjectBillRunIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object['bill-run'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1ObjectBillRunId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['bill-run']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1.object)['bill-run']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.object)['bill-run']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v1.object)['bill-run']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.v1.object)['bill-run']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1ObjectBillRunIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteV1ObjectBillRunIdMutationKey() {
  return ['v1', '/v1/object/bill-run/{id}', 'DELETE'] as const
}

export function getDeleteV1ObjectBillRunIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['bill-run']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.object)['bill-run']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.object)['bill-run']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1.object)['bill-run']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1.object)['bill-run']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ObjectBillRunIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object['bill-run'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteV1ObjectBillRunId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['bill-run']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1.object)['bill-run']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.object)['bill-run']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v1.object)['bill-run']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.v1.object)['bill-run']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1ObjectBillRunIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1ObjectCommunicationProfileIdQueryKey(
  params: Parameters<(typeof client.v1.object)['communication-profile']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.object)['communication-profile']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/object/communication-profile/{id}', params, keyArgs] as const
}

export function getV1ObjectCommunicationProfileIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['communication-profile']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['communication-profile']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.object)['communication-profile']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.object)['communication-profile']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.object)['communication-profile']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObjectCommunicationProfileIdQueryKey>
  >({
    queryKey: getV1ObjectCommunicationProfileIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.object['communication-profile'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1ObjectCommunicationProfileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['communication-profile']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['communication-profile']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1.object)['communication-profile']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.object)['communication-profile']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObjectCommunicationProfileIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.object)['communication-profile']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ObjectCommunicationProfileIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostV1ObjectContactMutationKey() {
  return ['v1', '/v1/object/contact', 'POST'] as const
}

export function getPostV1ObjectContactMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.object.contact.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.object.contact.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.object.contact.post>[0]
      options?: Parameters<typeof client.v1.object.contact.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObjectContactMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object.contact.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1ObjectContact<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.object.contact.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.object.contact.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.object.contact.post>[0]
          options?: Parameters<typeof client.v1.object.contact.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1ObjectContactMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1ObjectContactIdQueryKey(
  params: Parameters<typeof client.v1.object.contact>[0],
  options?: Parameters<ReturnType<typeof client.v1.object.contact>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/object/contact/{id}', params, keyArgs] as const
}

export function getV1ObjectContactIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.contact>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.contact>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.object.contact>[0],
  options?: Parameters<ReturnType<typeof client.v1.object.contact>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.object.contact>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObjectContactIdQueryKey>
  >({
    queryKey: getV1ObjectContactIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.object
        .contact(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1ObjectContactId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.contact>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.contact>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.object.contact>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.object.contact>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObjectContactIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.object.contact>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ObjectContactIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutV1ObjectContactIdMutationKey() {
  return ['v1', '/v1/object/contact/{id}', 'PUT'] as const
}

export function getPutV1ObjectContactIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.contact>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.object.contact>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.object.contact>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.object.contact>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.object.contact>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ObjectContactIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object.contact(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1ObjectContactId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.contact>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.object.contact>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.object.contact>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.object.contact>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.object.contact>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1ObjectContactIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteV1ObjectContactIdMutationKey() {
  return ['v1', '/v1/object/contact/{id}', 'DELETE'] as const
}

export function getDeleteV1ObjectContactIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.contact>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.object.contact>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.object.contact>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.object.contact>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.object.contact>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ObjectContactIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object.contact(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteV1ObjectContactId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.contact>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.object.contact>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.object.contact>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.object.contact>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.object.contact>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1ObjectContactIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1ObjectCreditBalanceAdjustmentMutationKey() {
  return ['v1', '/v1/object/credit-balance-adjustment', 'POST'] as const
}

export function getPostV1ObjectCreditBalanceAdjustmentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.object)['credit-balance-adjustment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.object)['credit-balance-adjustment']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.object)['credit-balance-adjustment']['post']>[0]
      options?: Parameters<(typeof client.v1.object)['credit-balance-adjustment']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObjectCreditBalanceAdjustmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object['credit-balance-adjustment'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1ObjectCreditBalanceAdjustment<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.object)['credit-balance-adjustment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.object)['credit-balance-adjustment']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.object)['credit-balance-adjustment']['post']>[0]
          options?: Parameters<(typeof client.v1.object)['credit-balance-adjustment']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1ObjectCreditBalanceAdjustmentMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1ObjectCreditBalanceAdjustmentIdQueryKey(
  params: Parameters<(typeof client.v1.object)['credit-balance-adjustment']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1.object)['credit-balance-adjustment']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/object/credit-balance-adjustment/{id}', params, keyArgs] as const
}

export function getV1ObjectCreditBalanceAdjustmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['credit-balance-adjustment']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['credit-balance-adjustment']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.object)['credit-balance-adjustment']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1.object)['credit-balance-adjustment']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1.object)['credit-balance-adjustment']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObjectCreditBalanceAdjustmentIdQueryKey>
  >({
    queryKey: getV1ObjectCreditBalanceAdjustmentIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.object['credit-balance-adjustment'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1ObjectCreditBalanceAdjustmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['credit-balance-adjustment']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['credit-balance-adjustment']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1.object)['credit-balance-adjustment']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.object)['credit-balance-adjustment']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObjectCreditBalanceAdjustmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1.object)['credit-balance-adjustment']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ObjectCreditBalanceAdjustmentIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutV1ObjectCreditBalanceAdjustmentIdMutationKey() {
  return ['v1', '/v1/object/credit-balance-adjustment/{id}', 'PUT'] as const
}

export function getPutV1ObjectCreditBalanceAdjustmentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['credit-balance-adjustment']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.object)['credit-balance-adjustment']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1.object)['credit-balance-adjustment']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1.object)['credit-balance-adjustment']>['put']>[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.object)['credit-balance-adjustment']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ObjectCreditBalanceAdjustmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object['credit-balance-adjustment'](params).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1ObjectCreditBalanceAdjustmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['credit-balance-adjustment']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1.object)['credit-balance-adjustment']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.object)['credit-balance-adjustment']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1.object)['credit-balance-adjustment']>['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.object)['credit-balance-adjustment']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1ObjectCreditBalanceAdjustmentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1ObjectExportMutationKey() {
  return ['v1', '/v1/object/export', 'POST'] as const
}

export function getPostV1ObjectExportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.object.export.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.object.export.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.object.export.post>[0]
      options?: Parameters<typeof client.v1.object.export.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObjectExportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object.export.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1ObjectExport<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.object.export.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.object.export.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.object.export.post>[0]
          options?: Parameters<typeof client.v1.object.export.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1ObjectExportMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1ObjectExportIdQueryKey(
  params: Parameters<typeof client.v1.object.export>[0],
  options?: Parameters<ReturnType<typeof client.v1.object.export>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/object/export/{id}', params, keyArgs] as const
}

export function getV1ObjectExportIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.export>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.export>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.object.export>[0],
  options?: Parameters<ReturnType<typeof client.v1.object.export>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.object.export>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObjectExportIdQueryKey>
  >({
    queryKey: getV1ObjectExportIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.object
        .export(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1ObjectExportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.export>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.export>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.object.export>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.object.export>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObjectExportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.object.export>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ObjectExportIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostV1ObjectFeatureMutationKey() {
  return ['v1', '/v1/object/feature', 'POST'] as const
}

export function getPostV1ObjectFeatureMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.object.feature.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.object.feature.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.object.feature.post>[0]
      options?: Parameters<typeof client.v1.object.feature.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObjectFeatureMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object.feature.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1ObjectFeature<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.object.feature.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.object.feature.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.object.feature.post>[0]
          options?: Parameters<typeof client.v1.object.feature.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1ObjectFeatureMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1ObjectFeatureIdQueryKey(
  params: Parameters<typeof client.v1.object.feature>[0],
  options?: Parameters<ReturnType<typeof client.v1.object.feature>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/object/feature/{id}', params, keyArgs] as const
}

export function getV1ObjectFeatureIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.feature>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.feature>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.object.feature>[0],
  options?: Parameters<ReturnType<typeof client.v1.object.feature>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.object.feature>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObjectFeatureIdQueryKey>
  >({
    queryKey: getV1ObjectFeatureIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.object
        .feature(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1ObjectFeatureId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.feature>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.feature>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.object.feature>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.object.feature>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObjectFeatureIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.object.feature>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ObjectFeatureIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutV1ObjectFeatureIdMutationKey() {
  return ['v1', '/v1/object/feature/{id}', 'PUT'] as const
}

export function getPutV1ObjectFeatureIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.feature>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.object.feature>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.object.feature>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.object.feature>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.object.feature>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ObjectFeatureIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object.feature(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1ObjectFeatureId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.feature>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.object.feature>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.object.feature>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.object.feature>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.object.feature>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1ObjectFeatureIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteV1ObjectFeatureIdMutationKey() {
  return ['v1', '/v1/object/feature/{id}', 'DELETE'] as const
}

export function getDeleteV1ObjectFeatureIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.feature>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.object.feature>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.object.feature>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.object.feature>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.object.feature>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ObjectFeatureIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object.feature(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteV1ObjectFeatureId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.feature>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.object.feature>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.object.feature>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.object.feature>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.object.feature>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1ObjectFeatureIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1ObjectImportMutationKey() {
  return ['v1', '/v1/object/import', 'POST'] as const
}

export function getPostV1ObjectImportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.object.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.object.import.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.object.import.post>[0]
      options?: Parameters<typeof client.v1.object.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObjectImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1ObjectImport<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.object.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.object.import.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.object.import.post>[0]
          options?: Parameters<typeof client.v1.object.import.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1ObjectImportMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1ObjectImportIdQueryKey(
  params: Parameters<typeof client.v1.object.import>[0],
  options?: Parameters<ReturnType<typeof client.v1.object.import>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/object/import/{id}', params, keyArgs] as const
}

export function getV1ObjectImportIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.import>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.import>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.object.import>[0],
  options?: Parameters<ReturnType<typeof client.v1.object.import>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.object.import>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObjectImportIdQueryKey>
  >({
    queryKey: getV1ObjectImportIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.object
        .import(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1ObjectImportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.import>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.import>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.object.import>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.object.import>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObjectImportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.object.import>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ObjectImportIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostV1ObjectInvoiceAdjustmentMutationKey() {
  return ['v1', '/v1/object/invoice-adjustment', 'POST'] as const
}

export function getPostV1ObjectInvoiceAdjustmentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.object)['invoice-adjustment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.object)['invoice-adjustment']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.object)['invoice-adjustment']['post']>[0]
      options?: Parameters<(typeof client.v1.object)['invoice-adjustment']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObjectInvoiceAdjustmentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object['invoice-adjustment'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1ObjectInvoiceAdjustment<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.object)['invoice-adjustment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.object)['invoice-adjustment']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.object)['invoice-adjustment']['post']>[0]
          options?: Parameters<(typeof client.v1.object)['invoice-adjustment']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1ObjectInvoiceAdjustmentMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1ObjectInvoiceAdjustmentIdQueryKey(
  params: Parameters<(typeof client.v1.object)['invoice-adjustment']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.object)['invoice-adjustment']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/object/invoice-adjustment/{id}', params, keyArgs] as const
}

export function getV1ObjectInvoiceAdjustmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['invoice-adjustment']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['invoice-adjustment']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.object)['invoice-adjustment']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.object)['invoice-adjustment']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.object)['invoice-adjustment']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObjectInvoiceAdjustmentIdQueryKey>
  >({
    queryKey: getV1ObjectInvoiceAdjustmentIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.object['invoice-adjustment'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1ObjectInvoiceAdjustmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['invoice-adjustment']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['invoice-adjustment']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1.object)['invoice-adjustment']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.object)['invoice-adjustment']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObjectInvoiceAdjustmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.object)['invoice-adjustment']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ObjectInvoiceAdjustmentIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutV1ObjectInvoiceAdjustmentIdMutationKey() {
  return ['v1', '/v1/object/invoice-adjustment/{id}', 'PUT'] as const
}

export function getPutV1ObjectInvoiceAdjustmentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['invoice-adjustment']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.object)['invoice-adjustment']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.object)['invoice-adjustment']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1.object)['invoice-adjustment']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v1.object)['invoice-adjustment']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ObjectInvoiceAdjustmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object['invoice-adjustment'](params).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1ObjectInvoiceAdjustmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['invoice-adjustment']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1.object)['invoice-adjustment']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.object)['invoice-adjustment']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v1.object)['invoice-adjustment']>['put']>[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.object)['invoice-adjustment']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1ObjectInvoiceAdjustmentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteV1ObjectInvoiceAdjustmentIdMutationKey() {
  return ['v1', '/v1/object/invoice-adjustment/{id}', 'DELETE'] as const
}

export function getDeleteV1ObjectInvoiceAdjustmentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['invoice-adjustment']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.object)['invoice-adjustment']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.object)['invoice-adjustment']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1.object)['invoice-adjustment']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1.object)['invoice-adjustment']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ObjectInvoiceAdjustmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object['invoice-adjustment'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteV1ObjectInvoiceAdjustmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['invoice-adjustment']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1.object)['invoice-adjustment']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.object)['invoice-adjustment']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v1.object)['invoice-adjustment']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.object)['invoice-adjustment']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1ObjectInvoiceAdjustmentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1ObjectInvoiceItemAdjustmentIdQueryKey(
  params: Parameters<(typeof client.v1.object)['invoice-item-adjustment']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.object)['invoice-item-adjustment']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/object/invoice-item-adjustment/{id}', params, keyArgs] as const
}

export function getV1ObjectInvoiceItemAdjustmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['invoice-item-adjustment']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['invoice-item-adjustment']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.object)['invoice-item-adjustment']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.object)['invoice-item-adjustment']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.object)['invoice-item-adjustment']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObjectInvoiceItemAdjustmentIdQueryKey>
  >({
    queryKey: getV1ObjectInvoiceItemAdjustmentIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.object['invoice-item-adjustment'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1ObjectInvoiceItemAdjustmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['invoice-item-adjustment']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['invoice-item-adjustment']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1.object)['invoice-item-adjustment']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.object)['invoice-item-adjustment']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObjectInvoiceItemAdjustmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.object)['invoice-item-adjustment']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ObjectInvoiceItemAdjustmentIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteV1ObjectInvoiceItemAdjustmentIdMutationKey() {
  return ['v1', '/v1/object/invoice-item-adjustment/{id}', 'DELETE'] as const
}

export function getDeleteV1ObjectInvoiceItemAdjustmentIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['invoice-item-adjustment']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.object)['invoice-item-adjustment']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1.object)['invoice-item-adjustment']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v1.object)['invoice-item-adjustment']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.object)['invoice-item-adjustment']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ObjectInvoiceItemAdjustmentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object['invoice-item-adjustment'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteV1ObjectInvoiceItemAdjustmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['invoice-item-adjustment']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1.object)['invoice-item-adjustment']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.object)['invoice-item-adjustment']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v1.object)['invoice-item-adjustment']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.object)['invoice-item-adjustment']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1ObjectInvoiceItemAdjustmentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1ObjectInvoiceItemIdQueryKey(
  params: Parameters<(typeof client.v1.object)['invoice-item']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.object)['invoice-item']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/object/invoice-item/{id}', params, keyArgs] as const
}

export function getV1ObjectInvoiceItemIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['invoice-item']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['invoice-item']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.object)['invoice-item']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.object)['invoice-item']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.object)['invoice-item']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObjectInvoiceItemIdQueryKey>
  >({
    queryKey: getV1ObjectInvoiceItemIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.object['invoice-item'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1ObjectInvoiceItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['invoice-item']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['invoice-item']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1.object)['invoice-item']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.object)['invoice-item']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObjectInvoiceItemIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.object)['invoice-item']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ObjectInvoiceItemIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostV1ObjectInvoicePaymentMutationKey() {
  return ['v1', '/v1/object/invoice-payment', 'POST'] as const
}

export function getPostV1ObjectInvoicePaymentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.object)['invoice-payment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.object)['invoice-payment']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.object)['invoice-payment']['post']>[0]
      options?: Parameters<(typeof client.v1.object)['invoice-payment']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObjectInvoicePaymentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object['invoice-payment'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1ObjectInvoicePayment<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.object)['invoice-payment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.object)['invoice-payment']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.object)['invoice-payment']['post']>[0]
          options?: Parameters<(typeof client.v1.object)['invoice-payment']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1ObjectInvoicePaymentMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1ObjectInvoicePaymentIdQueryKey(
  params: Parameters<(typeof client.v1.object)['invoice-payment']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.object)['invoice-payment']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/object/invoice-payment/{id}', params, keyArgs] as const
}

export function getV1ObjectInvoicePaymentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['invoice-payment']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['invoice-payment']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.object)['invoice-payment']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.object)['invoice-payment']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.object)['invoice-payment']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObjectInvoicePaymentIdQueryKey>
  >({
    queryKey: getV1ObjectInvoicePaymentIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.object['invoice-payment'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1ObjectInvoicePaymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['invoice-payment']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['invoice-payment']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1.object)['invoice-payment']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.object)['invoice-payment']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObjectInvoicePaymentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.object)['invoice-payment']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ObjectInvoicePaymentIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutV1ObjectInvoicePaymentIdMutationKey() {
  return ['v1', '/v1/object/invoice-payment/{id}', 'PUT'] as const
}

export function getPutV1ObjectInvoicePaymentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['invoice-payment']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.object)['invoice-payment']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.object)['invoice-payment']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1.object)['invoice-payment']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v1.object)['invoice-payment']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ObjectInvoicePaymentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object['invoice-payment'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1ObjectInvoicePaymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['invoice-payment']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1.object)['invoice-payment']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.object)['invoice-payment']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v1.object)['invoice-payment']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.v1.object)['invoice-payment']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1ObjectInvoicePaymentIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1ObjectInvoiceSplitItemIdQueryKey(
  params: Parameters<(typeof client.v1.object)['invoice-split-item']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.object)['invoice-split-item']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/object/invoice-split-item/{id}', params, keyArgs] as const
}

export function getV1ObjectInvoiceSplitItemIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['invoice-split-item']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['invoice-split-item']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.object)['invoice-split-item']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.object)['invoice-split-item']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.object)['invoice-split-item']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObjectInvoiceSplitItemIdQueryKey>
  >({
    queryKey: getV1ObjectInvoiceSplitItemIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.object['invoice-split-item'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1ObjectInvoiceSplitItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['invoice-split-item']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['invoice-split-item']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1.object)['invoice-split-item']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.object)['invoice-split-item']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObjectInvoiceSplitItemIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.object)['invoice-split-item']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ObjectInvoiceSplitItemIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getV1ObjectInvoiceSplitIdQueryKey(
  params: Parameters<(typeof client.v1.object)['invoice-split']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.object)['invoice-split']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/object/invoice-split/{id}', params, keyArgs] as const
}

export function getV1ObjectInvoiceSplitIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['invoice-split']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['invoice-split']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.object)['invoice-split']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.object)['invoice-split']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.object)['invoice-split']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObjectInvoiceSplitIdQueryKey>
  >({
    queryKey: getV1ObjectInvoiceSplitIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.object['invoice-split'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1ObjectInvoiceSplitId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['invoice-split']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['invoice-split']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1.object)['invoice-split']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.object)['invoice-split']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObjectInvoiceSplitIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.object)['invoice-split']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ObjectInvoiceSplitIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getV1ObjectInvoiceIdQueryKey(
  params: Parameters<typeof client.v1.object.invoice>[0],
  options?: Parameters<ReturnType<typeof client.v1.object.invoice>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/object/invoice/{id}', params, keyArgs] as const
}

export function getV1ObjectInvoiceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.invoice>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.invoice>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.object.invoice>[0],
  options?: Parameters<ReturnType<typeof client.v1.object.invoice>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.object.invoice>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObjectInvoiceIdQueryKey>
  >({
    queryKey: getV1ObjectInvoiceIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.object
        .invoice(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1ObjectInvoiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.invoice>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.invoice>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.object.invoice>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.object.invoice>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObjectInvoiceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.object.invoice>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ObjectInvoiceIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutV1ObjectInvoiceIdMutationKey() {
  return ['v1', '/v1/object/invoice/{id}', 'PUT'] as const
}

export function getPutV1ObjectInvoiceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.invoice>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.object.invoice>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.object.invoice>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.object.invoice>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.object.invoice>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ObjectInvoiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object.invoice(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1ObjectInvoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.invoice>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.object.invoice>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.object.invoice>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.object.invoice>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.object.invoice>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1ObjectInvoiceIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteV1ObjectInvoiceIdMutationKey() {
  return ['v1', '/v1/object/invoice/{id}', 'DELETE'] as const
}

export function getDeleteV1ObjectInvoiceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.invoice>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.object.invoice>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.object.invoice>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.object.invoice>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.object.invoice>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ObjectInvoiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object.invoice(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteV1ObjectInvoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.invoice>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.object.invoice>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.object.invoice>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.object.invoice>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.object.invoice>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1ObjectInvoiceIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1ObjectPaymentMutationKey() {
  return ['v1', '/v1/object/payment', 'POST'] as const
}

export function getPostV1ObjectPaymentMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.object.payment.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.object.payment.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.object.payment.post>[0]
      options?: Parameters<typeof client.v1.object.payment.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObjectPaymentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object.payment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1ObjectPayment<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.object.payment.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.object.payment.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.object.payment.post>[0]
          options?: Parameters<typeof client.v1.object.payment.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1ObjectPaymentMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1ObjectPaymentMethodMutationKey() {
  return ['v1', '/v1/object/payment-method', 'POST'] as const
}

export function getPostV1ObjectPaymentMethodMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.object)['payment-method']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.object)['payment-method']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.object)['payment-method']['post']>[0]
      options?: Parameters<(typeof client.v1.object)['payment-method']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObjectPaymentMethodMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object['payment-method'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1ObjectPaymentMethod<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.object)['payment-method']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.object)['payment-method']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.object)['payment-method']['post']>[0]
          options?: Parameters<(typeof client.v1.object)['payment-method']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1ObjectPaymentMethodMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1ObjectPaymentMethodSnapshotIdQueryKey(
  params: Parameters<(typeof client.v1.object)['payment-method-snapshot']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.object)['payment-method-snapshot']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/object/payment-method-snapshot/{id}', params, keyArgs] as const
}

export function getV1ObjectPaymentMethodSnapshotIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['payment-method-snapshot']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['payment-method-snapshot']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.object)['payment-method-snapshot']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.object)['payment-method-snapshot']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.object)['payment-method-snapshot']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObjectPaymentMethodSnapshotIdQueryKey>
  >({
    queryKey: getV1ObjectPaymentMethodSnapshotIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.object['payment-method-snapshot'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1ObjectPaymentMethodSnapshotId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['payment-method-snapshot']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['payment-method-snapshot']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1.object)['payment-method-snapshot']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.object)['payment-method-snapshot']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObjectPaymentMethodSnapshotIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.object)['payment-method-snapshot']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ObjectPaymentMethodSnapshotIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getV1ObjectPaymentMethodTransactionLogIdQueryKey(
  params: Parameters<(typeof client.v1.object)['payment-method-transaction-log']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1.object)['payment-method-transaction-log']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/object/payment-method-transaction-log/{id}', params, keyArgs] as const
}

export function getV1ObjectPaymentMethodTransactionLogIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['payment-method-transaction-log']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['payment-method-transaction-log']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.object)['payment-method-transaction-log']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1.object)['payment-method-transaction-log']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1.object)['payment-method-transaction-log']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObjectPaymentMethodTransactionLogIdQueryKey>
  >({
    queryKey: getV1ObjectPaymentMethodTransactionLogIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.object['payment-method-transaction-log'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1ObjectPaymentMethodTransactionLogId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['payment-method-transaction-log']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['payment-method-transaction-log']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1.object)['payment-method-transaction-log']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1.object)['payment-method-transaction-log']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObjectPaymentMethodTransactionLogIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1.object)['payment-method-transaction-log']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ObjectPaymentMethodTransactionLogIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getV1ObjectPaymentMethodIdQueryKey(
  params: Parameters<(typeof client.v1.object)['payment-method']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.object)['payment-method']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/object/payment-method/{id}', params, keyArgs] as const
}

export function getV1ObjectPaymentMethodIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['payment-method']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['payment-method']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.object)['payment-method']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.object)['payment-method']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.object)['payment-method']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObjectPaymentMethodIdQueryKey>
  >({
    queryKey: getV1ObjectPaymentMethodIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.object['payment-method'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1ObjectPaymentMethodId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['payment-method']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['payment-method']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1.object)['payment-method']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.object)['payment-method']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObjectPaymentMethodIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.object)['payment-method']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ObjectPaymentMethodIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutV1ObjectPaymentMethodIdMutationKey() {
  return ['v1', '/v1/object/payment-method/{id}', 'PUT'] as const
}

export function getPutV1ObjectPaymentMethodIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['payment-method']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.object)['payment-method']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.object)['payment-method']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1.object)['payment-method']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v1.object)['payment-method']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ObjectPaymentMethodIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object['payment-method'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1ObjectPaymentMethodId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['payment-method']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1.object)['payment-method']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.object)['payment-method']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v1.object)['payment-method']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.v1.object)['payment-method']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1ObjectPaymentMethodIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteV1ObjectPaymentMethodIdMutationKey() {
  return ['v1', '/v1/object/payment-method/{id}', 'DELETE'] as const
}

export function getDeleteV1ObjectPaymentMethodIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['payment-method']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.object)['payment-method']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.object)['payment-method']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1.object)['payment-method']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1.object)['payment-method']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ObjectPaymentMethodIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object['payment-method'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteV1ObjectPaymentMethodId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['payment-method']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1.object)['payment-method']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.object)['payment-method']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v1.object)['payment-method']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.v1.object)['payment-method']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1ObjectPaymentMethodIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1ObjectPaymentTransactionLogIdQueryKey(
  params: Parameters<(typeof client.v1.object)['payment-transaction-log']>[0],
) {
  return ['v1', '/v1/object/payment-transaction-log/{id}', params] as const
}

export function getV1ObjectPaymentTransactionLogIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['payment-transaction-log']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['payment-transaction-log']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.object)['payment-transaction-log']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.object)['payment-transaction-log']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.object)['payment-transaction-log']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObjectPaymentTransactionLogIdQueryKey>
  >({
    queryKey: getV1ObjectPaymentTransactionLogIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.object['payment-transaction-log'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1ObjectPaymentTransactionLogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['payment-transaction-log']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['payment-transaction-log']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1.object)['payment-transaction-log']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.object)['payment-transaction-log']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObjectPaymentTransactionLogIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.object)['payment-transaction-log']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ObjectPaymentTransactionLogIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getV1ObjectPaymentIdQueryKey(
  params: Parameters<typeof client.v1.object.payment>[0],
) {
  return ['v1', '/v1/object/payment/{id}', params] as const
}

export function getV1ObjectPaymentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.payment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.payment>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.object.payment>[0],
  options?: Parameters<ReturnType<typeof client.v1.object.payment>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.object.payment>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObjectPaymentIdQueryKey>
  >({
    queryKey: getV1ObjectPaymentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.object
        .payment(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1ObjectPaymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.payment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.payment>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.object.payment>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.object.payment>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObjectPaymentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.object.payment>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ObjectPaymentIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutV1ObjectPaymentIdMutationKey() {
  return ['v1', '/v1/object/payment/{id}', 'PUT'] as const
}

export function getPutV1ObjectPaymentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.payment>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.object.payment>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.object.payment>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.object.payment>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.object.payment>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ObjectPaymentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object.payment(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1ObjectPaymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.payment>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.object.payment>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.object.payment>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.object.payment>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.object.payment>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1ObjectPaymentIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteV1ObjectPaymentIdMutationKey() {
  return ['v1', '/v1/object/payment/{id}', 'DELETE'] as const
}

export function getDeleteV1ObjectPaymentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.payment>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.object.payment>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.object.payment>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.object.payment>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.object.payment>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ObjectPaymentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object.payment(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteV1ObjectPaymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.payment>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.object.payment>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.object.payment>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.object.payment>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.object.payment>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1ObjectPaymentIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1ObjectProductMutationKey() {
  return ['v1', '/v1/object/product', 'POST'] as const
}

export function getPostV1ObjectProductMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.object.product.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.object.product.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.object.product.post>[0]
      options?: Parameters<typeof client.v1.object.product.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObjectProductMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object.product.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1ObjectProduct<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.object.product.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.object.product.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.object.product.post>[0]
          options?: Parameters<typeof client.v1.object.product.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1ObjectProductMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1ObjectProductFeatureIdQueryKey(
  params: Parameters<(typeof client.v1.object)['product-feature']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.object)['product-feature']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/object/product-feature/{id}', params, keyArgs] as const
}

export function getV1ObjectProductFeatureIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['product-feature']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['product-feature']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.object)['product-feature']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.object)['product-feature']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.object)['product-feature']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObjectProductFeatureIdQueryKey>
  >({
    queryKey: getV1ObjectProductFeatureIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.object['product-feature'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1ObjectProductFeatureId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['product-feature']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['product-feature']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1.object)['product-feature']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.object)['product-feature']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObjectProductFeatureIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.object)['product-feature']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ObjectProductFeatureIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteV1ObjectProductFeatureIdMutationKey() {
  return ['v1', '/v1/object/product-feature/{id}', 'DELETE'] as const
}

export function getDeleteV1ObjectProductFeatureIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['product-feature']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.object)['product-feature']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.object)['product-feature']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1.object)['product-feature']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1.object)['product-feature']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ObjectProductFeatureIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object['product-feature'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteV1ObjectProductFeatureId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['product-feature']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1.object)['product-feature']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.object)['product-feature']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v1.object)['product-feature']>['delete']>[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.object)['product-feature']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1ObjectProductFeatureIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1ObjectProductRatePlanMutationKey() {
  return ['v1', '/v1/object/product-rate-plan', 'POST'] as const
}

export function getPostV1ObjectProductRatePlanMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.object)['product-rate-plan']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.object)['product-rate-plan']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.object)['product-rate-plan']['post']>[0]
      options?: Parameters<(typeof client.v1.object)['product-rate-plan']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObjectProductRatePlanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object['product-rate-plan'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1ObjectProductRatePlan<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.object)['product-rate-plan']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.object)['product-rate-plan']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.object)['product-rate-plan']['post']>[0]
          options?: Parameters<(typeof client.v1.object)['product-rate-plan']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1ObjectProductRatePlanMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1ObjectProductRatePlanChargeMutationKey() {
  return ['v1', '/v1/object/product-rate-plan-charge', 'POST'] as const
}

export function getPostV1ObjectProductRatePlanChargeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.object)['product-rate-plan-charge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.object)['product-rate-plan-charge']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.object)['product-rate-plan-charge']['post']>[0]
      options?: Parameters<(typeof client.v1.object)['product-rate-plan-charge']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObjectProductRatePlanChargeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object['product-rate-plan-charge'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1ObjectProductRatePlanCharge<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.object)['product-rate-plan-charge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.object)['product-rate-plan-charge']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.object)['product-rate-plan-charge']['post']>[0]
          options?: Parameters<(typeof client.v1.object)['product-rate-plan-charge']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1ObjectProductRatePlanChargeMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1ObjectProductRatePlanChargeTierIdQueryKey(
  params: Parameters<(typeof client.v1.object)['product-rate-plan-charge-tier']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1.object)['product-rate-plan-charge-tier']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/object/product-rate-plan-charge-tier/{id}', params, keyArgs] as const
}

export function getV1ObjectProductRatePlanChargeTierIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['product-rate-plan-charge-tier']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['product-rate-plan-charge-tier']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.object)['product-rate-plan-charge-tier']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1.object)['product-rate-plan-charge-tier']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1.object)['product-rate-plan-charge-tier']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObjectProductRatePlanChargeTierIdQueryKey>
  >({
    queryKey: getV1ObjectProductRatePlanChargeTierIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.object['product-rate-plan-charge-tier'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1ObjectProductRatePlanChargeTierId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['product-rate-plan-charge-tier']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['product-rate-plan-charge-tier']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1.object)['product-rate-plan-charge-tier']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1.object)['product-rate-plan-charge-tier']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObjectProductRatePlanChargeTierIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1.object)['product-rate-plan-charge-tier']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ObjectProductRatePlanChargeTierIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutV1ObjectProductRatePlanChargeTierIdMutationKey() {
  return ['v1', '/v1/object/product-rate-plan-charge-tier/{id}', 'PUT'] as const
}

export function getPutV1ObjectProductRatePlanChargeTierIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['product-rate-plan-charge-tier']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.object)['product-rate-plan-charge-tier']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1.object)['product-rate-plan-charge-tier']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1.object)['product-rate-plan-charge-tier']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.object)['product-rate-plan-charge-tier']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ObjectProductRatePlanChargeTierIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object['product-rate-plan-charge-tier'](params).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1ObjectProductRatePlanChargeTierId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['product-rate-plan-charge-tier']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1.object)['product-rate-plan-charge-tier']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1.object)['product-rate-plan-charge-tier']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1.object)['product-rate-plan-charge-tier']>['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.object)['product-rate-plan-charge-tier']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1ObjectProductRatePlanChargeTierIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1ObjectProductRatePlanChargeIdQueryKey(
  params: Parameters<(typeof client.v1.object)['product-rate-plan-charge']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.object)['product-rate-plan-charge']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/object/product-rate-plan-charge/{id}', params, keyArgs] as const
}

export function getV1ObjectProductRatePlanChargeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['product-rate-plan-charge']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['product-rate-plan-charge']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.object)['product-rate-plan-charge']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.object)['product-rate-plan-charge']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.object)['product-rate-plan-charge']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObjectProductRatePlanChargeIdQueryKey>
  >({
    queryKey: getV1ObjectProductRatePlanChargeIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.object['product-rate-plan-charge'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1ObjectProductRatePlanChargeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['product-rate-plan-charge']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['product-rate-plan-charge']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1.object)['product-rate-plan-charge']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.object)['product-rate-plan-charge']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObjectProductRatePlanChargeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1.object)['product-rate-plan-charge']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ObjectProductRatePlanChargeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutV1ObjectProductRatePlanChargeIdMutationKey() {
  return ['v1', '/v1/object/product-rate-plan-charge/{id}', 'PUT'] as const
}

export function getPutV1ObjectProductRatePlanChargeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['product-rate-plan-charge']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.object)['product-rate-plan-charge']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.object)['product-rate-plan-charge']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1.object)['product-rate-plan-charge']>['put']>[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.object)['product-rate-plan-charge']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ObjectProductRatePlanChargeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object['product-rate-plan-charge'](params).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1ObjectProductRatePlanChargeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['product-rate-plan-charge']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1.object)['product-rate-plan-charge']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.object)['product-rate-plan-charge']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1.object)['product-rate-plan-charge']>['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.object)['product-rate-plan-charge']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1ObjectProductRatePlanChargeIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteV1ObjectProductRatePlanChargeIdMutationKey() {
  return ['v1', '/v1/object/product-rate-plan-charge/{id}', 'DELETE'] as const
}

export function getDeleteV1ObjectProductRatePlanChargeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['product-rate-plan-charge']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.object)['product-rate-plan-charge']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1.object)['product-rate-plan-charge']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v1.object)['product-rate-plan-charge']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.object)['product-rate-plan-charge']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ObjectProductRatePlanChargeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object['product-rate-plan-charge'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteV1ObjectProductRatePlanChargeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['product-rate-plan-charge']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1.object)['product-rate-plan-charge']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.object)['product-rate-plan-charge']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v1.object)['product-rate-plan-charge']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.object)['product-rate-plan-charge']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1ObjectProductRatePlanChargeIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1ObjectProductRatePlanIdQueryKey(
  params: Parameters<(typeof client.v1.object)['product-rate-plan']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.object)['product-rate-plan']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/object/product-rate-plan/{id}', params, keyArgs] as const
}

export function getV1ObjectProductRatePlanIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['product-rate-plan']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['product-rate-plan']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.object)['product-rate-plan']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.object)['product-rate-plan']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.object)['product-rate-plan']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObjectProductRatePlanIdQueryKey>
  >({
    queryKey: getV1ObjectProductRatePlanIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.object['product-rate-plan'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1ObjectProductRatePlanId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['product-rate-plan']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['product-rate-plan']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1.object)['product-rate-plan']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.object)['product-rate-plan']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObjectProductRatePlanIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.object)['product-rate-plan']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ObjectProductRatePlanIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutV1ObjectProductRatePlanIdMutationKey() {
  return ['v1', '/v1/object/product-rate-plan/{id}', 'PUT'] as const
}

export function getPutV1ObjectProductRatePlanIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['product-rate-plan']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.object)['product-rate-plan']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.object)['product-rate-plan']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1.object)['product-rate-plan']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v1.object)['product-rate-plan']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ObjectProductRatePlanIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object['product-rate-plan'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1ObjectProductRatePlanId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['product-rate-plan']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1.object)['product-rate-plan']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.object)['product-rate-plan']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v1.object)['product-rate-plan']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.v1.object)['product-rate-plan']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1ObjectProductRatePlanIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteV1ObjectProductRatePlanIdMutationKey() {
  return ['v1', '/v1/object/product-rate-plan/{id}', 'DELETE'] as const
}

export function getDeleteV1ObjectProductRatePlanIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['product-rate-plan']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.object)['product-rate-plan']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.object)['product-rate-plan']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1.object)['product-rate-plan']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1.object)['product-rate-plan']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ObjectProductRatePlanIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object['product-rate-plan'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteV1ObjectProductRatePlanId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['product-rate-plan']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1.object)['product-rate-plan']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.object)['product-rate-plan']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v1.object)['product-rate-plan']>['delete']>[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.object)['product-rate-plan']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1ObjectProductRatePlanIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1ObjectProductIdQueryKey(
  params: Parameters<typeof client.v1.object.product>[0],
  options?: Parameters<ReturnType<typeof client.v1.object.product>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/object/product/{id}', params, keyArgs] as const
}

export function getV1ObjectProductIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.product>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.product>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.object.product>[0],
  options?: Parameters<ReturnType<typeof client.v1.object.product>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.object.product>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObjectProductIdQueryKey>
  >({
    queryKey: getV1ObjectProductIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.object
        .product(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1ObjectProductId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.product>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.product>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.object.product>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.object.product>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObjectProductIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.object.product>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ObjectProductIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutV1ObjectProductIdMutationKey() {
  return ['v1', '/v1/object/product/{id}', 'PUT'] as const
}

export function getPutV1ObjectProductIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.product>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.object.product>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.object.product>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.object.product>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.object.product>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ObjectProductIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object.product(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1ObjectProductId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.product>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.object.product>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.object.product>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.object.product>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.object.product>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1ObjectProductIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteV1ObjectProductIdMutationKey() {
  return ['v1', '/v1/object/product/{id}', 'DELETE'] as const
}

export function getDeleteV1ObjectProductIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.product>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.object.product>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.object.product>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.object.product>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.object.product>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ObjectProductIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object.product(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteV1ObjectProductId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.product>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.object.product>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.object.product>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.object.product>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.object.product>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1ObjectProductIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1ObjectRatePlanChargeTierIdQueryKey(
  params: Parameters<(typeof client.v1.object)['rate-plan-charge-tier']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.object)['rate-plan-charge-tier']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/object/rate-plan-charge-tier/{id}', params, keyArgs] as const
}

export function getV1ObjectRatePlanChargeTierIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['rate-plan-charge-tier']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['rate-plan-charge-tier']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.object)['rate-plan-charge-tier']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.object)['rate-plan-charge-tier']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.object)['rate-plan-charge-tier']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObjectRatePlanChargeTierIdQueryKey>
  >({
    queryKey: getV1ObjectRatePlanChargeTierIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.object['rate-plan-charge-tier'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1ObjectRatePlanChargeTierId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['rate-plan-charge-tier']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['rate-plan-charge-tier']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1.object)['rate-plan-charge-tier']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.object)['rate-plan-charge-tier']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObjectRatePlanChargeTierIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.object)['rate-plan-charge-tier']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ObjectRatePlanChargeTierIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getV1ObjectRatePlanChargeIdQueryKey(
  params: Parameters<(typeof client.v1.object)['rate-plan-charge']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.object)['rate-plan-charge']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/object/rate-plan-charge/{id}', params, keyArgs] as const
}

export function getV1ObjectRatePlanChargeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['rate-plan-charge']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['rate-plan-charge']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.object)['rate-plan-charge']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.object)['rate-plan-charge']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.object)['rate-plan-charge']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObjectRatePlanChargeIdQueryKey>
  >({
    queryKey: getV1ObjectRatePlanChargeIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.object['rate-plan-charge'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1ObjectRatePlanChargeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['rate-plan-charge']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['rate-plan-charge']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1.object)['rate-plan-charge']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.object)['rate-plan-charge']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObjectRatePlanChargeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.object)['rate-plan-charge']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ObjectRatePlanChargeIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutV1ObjectRatePlanChargeIdMutationKey() {
  return ['v1', '/v1/object/rate-plan-charge/{id}', 'PUT'] as const
}

export function getPutV1ObjectRatePlanChargeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['rate-plan-charge']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.object)['rate-plan-charge']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.object)['rate-plan-charge']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1.object)['rate-plan-charge']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v1.object)['rate-plan-charge']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ObjectRatePlanChargeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object['rate-plan-charge'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1ObjectRatePlanChargeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['rate-plan-charge']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1.object)['rate-plan-charge']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.object)['rate-plan-charge']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v1.object)['rate-plan-charge']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.v1.object)['rate-plan-charge']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1ObjectRatePlanChargeIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1ObjectRatePlanIdQueryKey(
  params: Parameters<(typeof client.v1.object)['rate-plan']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.object)['rate-plan']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/object/rate-plan/{id}', params, keyArgs] as const
}

export function getV1ObjectRatePlanIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['rate-plan']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['rate-plan']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.object)['rate-plan']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.object)['rate-plan']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.object)['rate-plan']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObjectRatePlanIdQueryKey>
  >({
    queryKey: getV1ObjectRatePlanIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.object['rate-plan'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1ObjectRatePlanId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['rate-plan']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['rate-plan']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1.object)['rate-plan']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.object)['rate-plan']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObjectRatePlanIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.object)['rate-plan']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ObjectRatePlanIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostV1ObjectRefundMutationKey() {
  return ['v1', '/v1/object/refund', 'POST'] as const
}

export function getPostV1ObjectRefundMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.object.refund.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.object.refund.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.object.refund.post>[0]
      options?: Parameters<typeof client.v1.object.refund.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObjectRefundMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object.refund.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1ObjectRefund<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.object.refund.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.object.refund.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.object.refund.post>[0]
          options?: Parameters<typeof client.v1.object.refund.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1ObjectRefundMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1ObjectRefundInvoicePaymentIdQueryKey(
  params: Parameters<(typeof client.v1.object)['refund-invoice-payment']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.object)['refund-invoice-payment']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/object/refund-invoice-payment/{id}', params, keyArgs] as const
}

export function getV1ObjectRefundInvoicePaymentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['refund-invoice-payment']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['refund-invoice-payment']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.object)['refund-invoice-payment']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.object)['refund-invoice-payment']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.object)['refund-invoice-payment']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObjectRefundInvoicePaymentIdQueryKey>
  >({
    queryKey: getV1ObjectRefundInvoicePaymentIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.object['refund-invoice-payment'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1ObjectRefundInvoicePaymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['refund-invoice-payment']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['refund-invoice-payment']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1.object)['refund-invoice-payment']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.object)['refund-invoice-payment']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObjectRefundInvoicePaymentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.object)['refund-invoice-payment']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ObjectRefundInvoicePaymentIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getV1ObjectRefundTransactionLogIdQueryKey(
  params: Parameters<(typeof client.v1.object)['refund-transaction-log']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.object)['refund-transaction-log']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/object/refund-transaction-log/{id}', params, keyArgs] as const
}

export function getV1ObjectRefundTransactionLogIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['refund-transaction-log']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['refund-transaction-log']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.object)['refund-transaction-log']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.object)['refund-transaction-log']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.object)['refund-transaction-log']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObjectRefundTransactionLogIdQueryKey>
  >({
    queryKey: getV1ObjectRefundTransactionLogIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.object['refund-transaction-log'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1ObjectRefundTransactionLogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['refund-transaction-log']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['refund-transaction-log']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1.object)['refund-transaction-log']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.object)['refund-transaction-log']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObjectRefundTransactionLogIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.object)['refund-transaction-log']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ObjectRefundTransactionLogIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getV1ObjectRefundIdQueryKey(
  params: Parameters<typeof client.v1.object.refund>[0],
  options?: Parameters<ReturnType<typeof client.v1.object.refund>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/object/refund/{id}', params, keyArgs] as const
}

export function getV1ObjectRefundIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.refund>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.refund>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.object.refund>[0],
  options?: Parameters<ReturnType<typeof client.v1.object.refund>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.object.refund>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObjectRefundIdQueryKey>
  >({
    queryKey: getV1ObjectRefundIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.object
        .refund(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1ObjectRefundId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.refund>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.refund>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.object.refund>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.object.refund>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObjectRefundIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.object.refund>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ObjectRefundIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutV1ObjectRefundIdMutationKey() {
  return ['v1', '/v1/object/refund/{id}', 'PUT'] as const
}

export function getPutV1ObjectRefundIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.refund>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.object.refund>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.object.refund>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.object.refund>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.object.refund>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ObjectRefundIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object.refund(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1ObjectRefundId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.refund>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.object.refund>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.object.refund>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.object.refund>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.object.refund>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1ObjectRefundIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteV1ObjectRefundIdMutationKey() {
  return ['v1', '/v1/object/refund/{id}', 'DELETE'] as const
}

export function getDeleteV1ObjectRefundIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.refund>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.object.refund>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.object.refund>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.object.refund>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.object.refund>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ObjectRefundIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object.refund(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteV1ObjectRefundId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.refund>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.object.refund>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.object.refund>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.object.refund>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.object.refund>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1ObjectRefundIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1ObjectSubscriptionProductFeatureIdQueryKey(
  params: Parameters<(typeof client.v1.object)['subscription-product-feature']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1.object)['subscription-product-feature']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/object/subscription-product-feature/{id}', params, keyArgs] as const
}

export function getV1ObjectSubscriptionProductFeatureIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['subscription-product-feature']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['subscription-product-feature']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.object)['subscription-product-feature']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1.object)['subscription-product-feature']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1.object)['subscription-product-feature']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObjectSubscriptionProductFeatureIdQueryKey>
  >({
    queryKey: getV1ObjectSubscriptionProductFeatureIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.object['subscription-product-feature'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1ObjectSubscriptionProductFeatureId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['subscription-product-feature']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['subscription-product-feature']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1.object)['subscription-product-feature']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.object)['subscription-product-feature']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObjectSubscriptionProductFeatureIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1.object)['subscription-product-feature']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ObjectSubscriptionProductFeatureIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getV1ObjectSubscriptionIdQueryKey(
  params: Parameters<typeof client.v1.object.subscription>[0],
  options?: Parameters<ReturnType<typeof client.v1.object.subscription>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/object/subscription/{id}', params, keyArgs] as const
}

export function getV1ObjectSubscriptionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.subscription>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.subscription>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.object.subscription>[0],
  options?: Parameters<ReturnType<typeof client.v1.object.subscription>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.object.subscription>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObjectSubscriptionIdQueryKey>
  >({
    queryKey: getV1ObjectSubscriptionIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.object
        .subscription(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1ObjectSubscriptionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.subscription>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.subscription>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.object.subscription>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.object.subscription>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObjectSubscriptionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.object.subscription>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ObjectSubscriptionIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutV1ObjectSubscriptionIdMutationKey() {
  return ['v1', '/v1/object/subscription/{id}', 'PUT'] as const
}

export function getPutV1ObjectSubscriptionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.subscription>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.object.subscription>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.object.subscription>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.object.subscription>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.object.subscription>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ObjectSubscriptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object.subscription(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1ObjectSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.subscription>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.object.subscription>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.object.subscription>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.object.subscription>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.object.subscription>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1ObjectSubscriptionIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteV1ObjectSubscriptionIdMutationKey() {
  return ['v1', '/v1/object/subscription/{id}', 'DELETE'] as const
}

export function getDeleteV1ObjectSubscriptionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.subscription>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.object.subscription>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.object.subscription>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.object.subscription>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.object.subscription>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ObjectSubscriptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object.subscription(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteV1ObjectSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.subscription>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.object.subscription>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.object.subscription>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.object.subscription>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.object.subscription>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1ObjectSubscriptionIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1ObjectTaxationItemMutationKey() {
  return ['v1', '/v1/object/taxation-item', 'POST'] as const
}

export function getPostV1ObjectTaxationItemMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.object)['taxation-item']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.object)['taxation-item']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.object)['taxation-item']['post']>[0]
      options?: Parameters<(typeof client.v1.object)['taxation-item']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObjectTaxationItemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object['taxation-item'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1ObjectTaxationItem<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.object)['taxation-item']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.object)['taxation-item']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.object)['taxation-item']['post']>[0]
          options?: Parameters<(typeof client.v1.object)['taxation-item']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1ObjectTaxationItemMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1ObjectTaxationItemIdQueryKey(
  params: Parameters<(typeof client.v1.object)['taxation-item']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.object)['taxation-item']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/object/taxation-item/{id}', params, keyArgs] as const
}

export function getV1ObjectTaxationItemIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['taxation-item']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['taxation-item']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.object)['taxation-item']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.object)['taxation-item']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.object)['taxation-item']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObjectTaxationItemIdQueryKey>
  >({
    queryKey: getV1ObjectTaxationItemIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.object['taxation-item'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1ObjectTaxationItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['taxation-item']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['taxation-item']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1.object)['taxation-item']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.object)['taxation-item']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObjectTaxationItemIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.object)['taxation-item']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ObjectTaxationItemIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutV1ObjectTaxationItemIdMutationKey() {
  return ['v1', '/v1/object/taxation-item/{id}', 'PUT'] as const
}

export function getPutV1ObjectTaxationItemIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['taxation-item']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.object)['taxation-item']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.object)['taxation-item']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1.object)['taxation-item']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v1.object)['taxation-item']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ObjectTaxationItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object['taxation-item'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1ObjectTaxationItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['taxation-item']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1.object)['taxation-item']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.object)['taxation-item']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v1.object)['taxation-item']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.v1.object)['taxation-item']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1ObjectTaxationItemIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteV1ObjectTaxationItemIdMutationKey() {
  return ['v1', '/v1/object/taxation-item/{id}', 'DELETE'] as const
}

export function getDeleteV1ObjectTaxationItemIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['taxation-item']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.object)['taxation-item']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.object)['taxation-item']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1.object)['taxation-item']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1.object)['taxation-item']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ObjectTaxationItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object['taxation-item'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteV1ObjectTaxationItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['taxation-item']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1.object)['taxation-item']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.object)['taxation-item']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v1.object)['taxation-item']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.v1.object)['taxation-item']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1ObjectTaxationItemIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1ObjectUnitOfMeasureMutationKey() {
  return ['v1', '/v1/object/unit-of-measure', 'POST'] as const
}

export function getPostV1ObjectUnitOfMeasureMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.object)['unit-of-measure']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.object)['unit-of-measure']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.object)['unit-of-measure']['post']>[0]
      options?: Parameters<(typeof client.v1.object)['unit-of-measure']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObjectUnitOfMeasureMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object['unit-of-measure'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1ObjectUnitOfMeasure<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.object)['unit-of-measure']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.object)['unit-of-measure']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.object)['unit-of-measure']['post']>[0]
          options?: Parameters<(typeof client.v1.object)['unit-of-measure']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1ObjectUnitOfMeasureMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1ObjectUnitOfMeasureIdQueryKey(
  params: Parameters<(typeof client.v1.object)['unit-of-measure']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.object)['unit-of-measure']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/object/unit-of-measure/{id}', params, keyArgs] as const
}

export function getV1ObjectUnitOfMeasureIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['unit-of-measure']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['unit-of-measure']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.object)['unit-of-measure']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.object)['unit-of-measure']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.object)['unit-of-measure']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObjectUnitOfMeasureIdQueryKey>
  >({
    queryKey: getV1ObjectUnitOfMeasureIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.object['unit-of-measure'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1ObjectUnitOfMeasureId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['unit-of-measure']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['unit-of-measure']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1.object)['unit-of-measure']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.object)['unit-of-measure']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObjectUnitOfMeasureIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.object)['unit-of-measure']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ObjectUnitOfMeasureIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutV1ObjectUnitOfMeasureIdMutationKey() {
  return ['v1', '/v1/object/unit-of-measure/{id}', 'PUT'] as const
}

export function getPutV1ObjectUnitOfMeasureIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['unit-of-measure']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.object)['unit-of-measure']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.object)['unit-of-measure']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1.object)['unit-of-measure']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v1.object)['unit-of-measure']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ObjectUnitOfMeasureIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object['unit-of-measure'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1ObjectUnitOfMeasureId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.object)['unit-of-measure']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1.object)['unit-of-measure']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.object)['unit-of-measure']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v1.object)['unit-of-measure']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.v1.object)['unit-of-measure']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1ObjectUnitOfMeasureIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteV1ObjectUnitOfMeasureIdMutationKey() {
  return ['v1', '/v1/object/unit-of-measure/{id}', 'DELETE'] as const
}

export function getDeleteV1ObjectUnitOfMeasureIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['unit-of-measure']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.object)['unit-of-measure']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.object)['unit-of-measure']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1.object)['unit-of-measure']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1.object)['unit-of-measure']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ObjectUnitOfMeasureIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object['unit-of-measure'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteV1ObjectUnitOfMeasureId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.object)['unit-of-measure']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1.object)['unit-of-measure']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.object)['unit-of-measure']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v1.object)['unit-of-measure']>['delete']>[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.object)['unit-of-measure']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1ObjectUnitOfMeasureIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1ObjectUsageMutationKey() {
  return ['v1', '/v1/object/usage', 'POST'] as const
}

export function getPostV1ObjectUsageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.object.usage.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.object.usage.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.object.usage.post>[0]
      options?: Parameters<typeof client.v1.object.usage.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ObjectUsageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object.usage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1ObjectUsage<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.object.usage.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.object.usage.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.object.usage.post>[0]
          options?: Parameters<typeof client.v1.object.usage.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1ObjectUsageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1ObjectUsageIdQueryKey(
  params: Parameters<typeof client.v1.object.usage>[0],
  options?: Parameters<ReturnType<typeof client.v1.object.usage>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/object/usage/{id}', params, keyArgs] as const
}

export function getV1ObjectUsageIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.usage>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.usage>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.object.usage>[0],
  options?: Parameters<ReturnType<typeof client.v1.object.usage>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.object.usage>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ObjectUsageIdQueryKey>
  >({
    queryKey: getV1ObjectUsageIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.object
        .usage(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1ObjectUsageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.usage>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.usage>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.object.usage>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.object.usage>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ObjectUsageIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.object.usage>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ObjectUsageIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutV1ObjectUsageIdMutationKey() {
  return ['v1', '/v1/object/usage/{id}', 'PUT'] as const
}

export function getPutV1ObjectUsageIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.usage>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.object.usage>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.object.usage>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.object.usage>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.object.usage>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ObjectUsageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object.usage(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1ObjectUsageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.usage>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.object.usage>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.object.usage>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.object.usage>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.object.usage>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1ObjectUsageIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteV1ObjectUsageIdMutationKey() {
  return ['v1', '/v1/object/usage/{id}', 'DELETE'] as const
}

export function getDeleteV1ObjectUsageIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.usage>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.object.usage>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.object.usage>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.object.usage>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.object.usage>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ObjectUsageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.object.usage(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteV1ObjectUsageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.object.usage>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.object.usage>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.object.usage>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.object.usage>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.object.usage>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1ObjectUsageIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1OperationsBillingPreviewMutationKey() {
  return ['v1', '/v1/operations/billing-preview', 'POST'] as const
}

export function getPostV1OperationsBillingPreviewMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.operations)['billing-preview']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.operations)['billing-preview']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.operations)['billing-preview']['post']>[0]
      options?: Parameters<(typeof client.v1.operations)['billing-preview']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OperationsBillingPreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.operations['billing-preview'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1OperationsBillingPreview<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.operations)['billing-preview']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.operations)['billing-preview']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.operations)['billing-preview']['post']>[0]
          options?: Parameters<(typeof client.v1.operations)['billing-preview']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1OperationsBillingPreviewMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1OperationsInvoiceCollectMutationKey() {
  return ['v1', '/v1/operations/invoice-collect', 'POST'] as const
}

export function getPostV1OperationsInvoiceCollectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.operations)['invoice-collect']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.operations)['invoice-collect']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.operations)['invoice-collect']['post']>[0]
      options?: Parameters<(typeof client.v1.operations)['invoice-collect']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OperationsInvoiceCollectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.operations['invoice-collect'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1OperationsInvoiceCollect<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.operations)['invoice-collect']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.operations)['invoice-collect']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1.operations)['invoice-collect']['post']>[0]
          options?: Parameters<(typeof client.v1.operations)['invoice-collect']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1OperationsInvoiceCollectMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1OrderLineItemsBulkMutationKey() {
  return ['v1', '/v1/order-line-items/bulk', 'POST'] as const
}

export function getPostV1OrderLineItemsBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['order-line-items']['bulk']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['order-line-items']['bulk']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['order-line-items']['bulk']['post']>[0]
      options?: Parameters<(typeof client.v1)['order-line-items']['bulk']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OrderLineItemsBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['order-line-items'].bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1OrderLineItemsBulk<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['order-line-items']['bulk']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['order-line-items']['bulk']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['order-line-items']['bulk']['post']>[0]
          options?: Parameters<(typeof client.v1)['order-line-items']['bulk']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1OrderLineItemsBulkMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1OrderLineItemsItemIdQueryKey(
  params: Parameters<(typeof client.v1)['order-line-items']>[0],
) {
  return ['v1', '/v1/order-line-items/{itemId}', params] as const
}

export function getV1OrderLineItemsItemIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['order-line-items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['order-line-items']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['order-line-items']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['order-line-items']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['order-line-items']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrderLineItemsItemIdQueryKey>
  >({
    queryKey: getV1OrderLineItemsItemIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['order-line-items'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1OrderLineItemsItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['order-line-items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['order-line-items']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1)['order-line-items']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['order-line-items']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrderLineItemsItemIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['order-line-items']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1OrderLineItemsItemIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutV1OrderLineItemsItemIdMutationKey() {
  return ['v1', '/v1/order-line-items/{itemId}', 'PUT'] as const
}

export function getPutV1OrderLineItemsItemIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['order-line-items']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['order-line-items']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['order-line-items']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1)['order-line-items']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['order-line-items']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1OrderLineItemsItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['order-line-items'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1OrderLineItemsItemId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['order-line-items']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['order-line-items']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['order-line-items']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v1)['order-line-items']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.v1)['order-line-items']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1OrderLineItemsItemIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1OrdersQueryKey(options?: Parameters<typeof client.v1.orders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/orders', keyArgs] as const
}

export function getV1OrdersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.orders.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.orders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.orders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrdersQueryKey>
  >({
    queryKey: getV1OrdersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.orders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1Orders<
  TData = Extract<Awaited<ReturnType<typeof client.v1.orders.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.orders.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.orders.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.orders.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1OrdersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostV1OrdersMutationKey() {
  return ['v1', '/v1/orders', 'POST'] as const
}

export function getPostV1OrdersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.orders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.orders.post>[0]
      options?: Parameters<typeof client.v1.orders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.orders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1Orders<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.orders.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.orders.post>[0]
          options?: Parameters<typeof client.v1.orders.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1OrdersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1OrdersInvoiceOwnerAccountNumberQueryKey(
  params: Parameters<typeof client.v1.orders.invoiceOwner>[0],
  options?: Parameters<ReturnType<typeof client.v1.orders.invoiceOwner>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/orders/invoiceOwner/{accountNumber}', params, keyArgs] as const
}

export function getV1OrdersInvoiceOwnerAccountNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.orders.invoiceOwner>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.orders.invoiceOwner>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.orders.invoiceOwner>[0],
  options?: Parameters<ReturnType<typeof client.v1.orders.invoiceOwner>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.orders.invoiceOwner>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrdersInvoiceOwnerAccountNumberQueryKey>
  >({
    queryKey: getV1OrdersInvoiceOwnerAccountNumberQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.orders
        .invoiceOwner(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1OrdersInvoiceOwnerAccountNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.orders.invoiceOwner>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.orders.invoiceOwner>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.orders.invoiceOwner>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.orders.invoiceOwner>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrdersInvoiceOwnerAccountNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.orders.invoiceOwner>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1OrdersInvoiceOwnerAccountNumberQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostV1OrdersPreviewMutationKey() {
  return ['v1', '/v1/orders/preview', 'POST'] as const
}

export function getPostV1OrdersPreviewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.orders.preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.orders.preview.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.orders.preview.post>[0]
      options?: Parameters<typeof client.v1.orders.preview.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OrdersPreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.orders.preview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1OrdersPreview<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.orders.preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.orders.preview.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.orders.preview.post>[0]
          options?: Parameters<typeof client.v1.orders.preview.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1OrdersPreviewMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1OrdersSubscriptionSubscriptionNumberQueryKey(
  params: Parameters<typeof client.v1.orders.subscription>[0],
  options?: Parameters<ReturnType<typeof client.v1.orders.subscription>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/orders/subscription/{subscriptionNumber}', params, keyArgs] as const
}

export function getV1OrdersSubscriptionSubscriptionNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.orders.subscription>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.orders.subscription>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.orders.subscription>[0],
  options?: Parameters<ReturnType<typeof client.v1.orders.subscription>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.orders.subscription>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrdersSubscriptionSubscriptionNumberQueryKey>
  >({
    queryKey: getV1OrdersSubscriptionSubscriptionNumberQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.orders
        .subscription(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1OrdersSubscriptionSubscriptionNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.orders.subscription>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.orders.subscription>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.orders.subscription>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.orders.subscription>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrdersSubscriptionSubscriptionNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.orders.subscription>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1OrdersSubscriptionSubscriptionNumberQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getV1OrdersSubscriptionOwnerAccountNumberQueryKey(
  params: Parameters<typeof client.v1.orders.subscriptionOwner>[0],
  options?: Parameters<ReturnType<typeof client.v1.orders.subscriptionOwner>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/orders/subscriptionOwner/{accountNumber}', params, keyArgs] as const
}

export function getV1OrdersSubscriptionOwnerAccountNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.orders.subscriptionOwner>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.orders.subscriptionOwner>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.orders.subscriptionOwner>[0],
  options?: Parameters<ReturnType<typeof client.v1.orders.subscriptionOwner>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.orders.subscriptionOwner>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrdersSubscriptionOwnerAccountNumberQueryKey>
  >({
    queryKey: getV1OrdersSubscriptionOwnerAccountNumberQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.orders
        .subscriptionOwner(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1OrdersSubscriptionOwnerAccountNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.orders.subscriptionOwner>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.orders.subscriptionOwner>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.orders.subscriptionOwner>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.orders.subscriptionOwner>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrdersSubscriptionOwnerAccountNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.orders.subscriptionOwner>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1OrdersSubscriptionOwnerAccountNumberQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getV1OrdersTermSubscriptionNumberQueryKey(
  params: Parameters<typeof client.v1.orders.term>[0],
  options?: Parameters<ReturnType<typeof client.v1.orders.term>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/orders/term/{subscriptionNumber}', params, keyArgs] as const
}

export function getV1OrdersTermSubscriptionNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.orders.term>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.orders.term>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.orders.term>[0],
  options?: Parameters<ReturnType<typeof client.v1.orders.term>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.orders.term>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrdersTermSubscriptionNumberQueryKey>
  >({
    queryKey: getV1OrdersTermSubscriptionNumberQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.orders
        .term(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1OrdersTermSubscriptionNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.orders.term>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.orders.term>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.orders.term>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.orders.term>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrdersTermSubscriptionNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.orders.term>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1OrdersTermSubscriptionNumberQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getV1OrdersOrderNumberQueryKey(params: Parameters<typeof client.v1.orders>[0]) {
  return ['v1', '/v1/orders/{orderNumber}', params] as const
}

export function getV1OrdersOrderNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.orders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.orders>[0],
  options?: Parameters<ReturnType<typeof client.v1.orders>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.orders>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrdersOrderNumberQueryKey>
  >({
    queryKey: getV1OrdersOrderNumberQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .orders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1OrdersOrderNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.orders>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v1.orders>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.orders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrdersOrderNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.orders>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1OrdersOrderNumberQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteV1OrdersOrderNumberMutationKey() {
  return ['v1', '/v1/orders/{orderNumber}', 'DELETE'] as const
}

export function getDeleteV1OrdersOrderNumberMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.orders>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.orders>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.orders>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.orders>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1OrdersOrderNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.orders(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteV1OrdersOrderNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.orders>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.orders>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.orders>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.orders>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.orders>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1OrdersOrderNumberMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1OrdersOrderNumberCustomFieldsMutationKey() {
  return ['v1', '/v1/orders/{orderNumber}/customFields', 'PUT'] as const
}

export function getPutV1OrdersOrderNumberCustomFieldsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.orders>['customFields']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.orders>['customFields']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.orders>['customFields']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.orders>['customFields']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1OrdersOrderNumberCustomFieldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.orders(params).customFields.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1OrdersOrderNumberCustomFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.orders>['customFields']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.orders>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.orders>['customFields']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.orders>['customFields']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.orders>['customFields']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1OrdersOrderNumberCustomFieldsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1OrdersOrderNumberEvergreenMetricsSubscriptionNumberQueryKey(
  params: Parameters<typeof client.v1.orders>[0],
  params2: Parameters<ReturnType<typeof client.v1.orders>['evergreenMetrics']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.v1.orders>['evergreenMetrics']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/orders/{orderNumber}/evergreenMetrics/{subscriptionNumber}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1OrdersOrderNumberEvergreenMetricsSubscriptionNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.orders>['evergreenMetrics']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.orders>['evergreenMetrics']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.orders>[0],
  params2: Parameters<ReturnType<typeof client.v1.orders>['evergreenMetrics']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.v1.orders>['evergreenMetrics']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.orders>['evergreenMetrics']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrdersOrderNumberEvergreenMetricsSubscriptionNumberQueryKey>
  >({
    queryKey: getV1OrdersOrderNumberEvergreenMetricsSubscriptionNumberQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .orders(params)
        .evergreenMetrics(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1OrdersOrderNumberEvergreenMetricsSubscriptionNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.orders>['evergreenMetrics']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.orders>['evergreenMetrics']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.orders>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.orders>['evergreenMetrics']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.orders>['evergreenMetrics']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrdersOrderNumberEvergreenMetricsSubscriptionNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.v1.orders>['evergreenMetrics']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getV1OrdersOrderNumberEvergreenMetricsSubscriptionNumberQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getV1OrdersOrderNumberRampMetricsQueryKey(
  params: Parameters<typeof client.v1.orders>[0],
) {
  return ['v1', '/v1/orders/{orderNumber}/ramp-metrics', params] as const
}

export function getV1OrdersOrderNumberRampMetricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.orders>['ramp-metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.orders>['ramp-metrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.orders>[0],
  options?: Parameters<ReturnType<typeof client.v1.orders>['ramp-metrics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.orders>['ramp-metrics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1OrdersOrderNumberRampMetricsQueryKey>
  >({
    queryKey: getV1OrdersOrderNumberRampMetricsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .orders(params)
        ['ramp-metrics'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1OrdersOrderNumberRampMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.orders>['ramp-metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.orders>['ramp-metrics']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.orders>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.orders>['ramp-metrics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1OrdersOrderNumberRampMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.orders>['ramp-metrics']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1OrdersOrderNumberRampMetricsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutV1OrdersOrderNumberTriggerDatesMutationKey() {
  return ['v1', '/v1/orders/{orderNumber}/triggerDates', 'PUT'] as const
}

export function getPutV1OrdersOrderNumberTriggerDatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.orders>['triggerDates']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.orders>['triggerDates']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.orders>['triggerDates']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.orders>['triggerDates']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1OrdersOrderNumberTriggerDatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.orders(params).triggerDates.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1OrdersOrderNumberTriggerDates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.orders>['triggerDates']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.orders>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.orders>['triggerDates']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.orders>['triggerDates']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.orders>['triggerDates']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1OrdersOrderNumberTriggerDatesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1PaymentMethodsMutationKey() {
  return ['v1', '/v1/payment-methods', 'POST'] as const
}

export function getPostV1PaymentMethodsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['payment-methods']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['payment-methods']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['payment-methods']['post']>[0]
      options?: Parameters<(typeof client.v1)['payment-methods']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PaymentMethodsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['payment-methods'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1PaymentMethods<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['payment-methods']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['payment-methods']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['payment-methods']['post']>[0]
          options?: Parameters<(typeof client.v1)['payment-methods']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1PaymentMethodsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1PaymentMethodsCreditCardsMutationKey() {
  return ['v1', '/v1/payment-methods/credit-cards', 'POST'] as const
}

export function getPostV1PaymentMethodsCreditCardsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['payment-methods']['credit-cards']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['payment-methods']['credit-cards']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['payment-methods']['credit-cards']['post']>[0]
      options?: Parameters<(typeof client.v1)['payment-methods']['credit-cards']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PaymentMethodsCreditCardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['payment-methods']['credit-cards'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1PaymentMethodsCreditCards<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['payment-methods']['credit-cards']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['payment-methods']['credit-cards']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['payment-methods']['credit-cards']['post']>[0]
          options?: Parameters<(typeof client.v1)['payment-methods']['credit-cards']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1PaymentMethodsCreditCardsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1PaymentMethodsCreditCardsAccountsAccountKeyQueryKey(
  params: Parameters<(typeof client.v1)['payment-methods']['credit-cards']['accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1)['payment-methods']['credit-cards']['accounts']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/payment-methods/credit-cards/accounts/{account-key}', params, keyArgs] as const
}

export function getV1PaymentMethodsCreditCardsAccountsAccountKeyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1)['payment-methods']['credit-cards']['accounts']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1)['payment-methods']['credit-cards']['accounts']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['payment-methods']['credit-cards']['accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1)['payment-methods']['credit-cards']['accounts']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v1)['payment-methods']['credit-cards']['accounts']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PaymentMethodsCreditCardsAccountsAccountKeyQueryKey>
  >({
    queryKey: getV1PaymentMethodsCreditCardsAccountsAccountKeyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['payment-methods']['credit-cards']
        .accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1PaymentMethodsCreditCardsAccountsAccountKey<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1)['payment-methods']['credit-cards']['accounts']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1)['payment-methods']['credit-cards']['accounts']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1)['payment-methods']['credit-cards']['accounts']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1)['payment-methods']['credit-cards']['accounts']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentMethodsCreditCardsAccountsAccountKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1)['payment-methods']['credit-cards']['accounts']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1PaymentMethodsCreditCardsAccountsAccountKeyQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutV1PaymentMethodsCreditCardsPaymentMethodIdMutationKey() {
  return ['v1', '/v1/payment-methods/credit-cards/{payment-method-id}', 'PUT'] as const
}

export function getPutV1PaymentMethodsCreditCardsPaymentMethodIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['payment-methods']['credit-cards']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['payment-methods']['credit-cards']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-methods']['credit-cards']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1)['payment-methods']['credit-cards']>['put']>[0]
      options?: Parameters<
        ReturnType<(typeof client.v1)['payment-methods']['credit-cards']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PaymentMethodsCreditCardsPaymentMethodIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['payment-methods']
        ['credit-cards'](params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1PaymentMethodsCreditCardsPaymentMethodId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['payment-methods']['credit-cards']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['payment-methods']['credit-cards']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1)['payment-methods']['credit-cards']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1)['payment-methods']['credit-cards']>['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1)['payment-methods']['credit-cards']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1PaymentMethodsCreditCardsPaymentMethodIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1PaymentMethodsDecryptionMutationKey() {
  return ['v1', '/v1/payment-methods/decryption', 'POST'] as const
}

export function getPostV1PaymentMethodsDecryptionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['payment-methods']['decryption']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['payment-methods']['decryption']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['payment-methods']['decryption']['post']>[0]
      options?: Parameters<(typeof client.v1)['payment-methods']['decryption']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PaymentMethodsDecryptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['payment-methods'].decryption.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1PaymentMethodsDecryption<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['payment-methods']['decryption']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['payment-methods']['decryption']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['payment-methods']['decryption']['post']>[0]
          options?: Parameters<(typeof client.v1)['payment-methods']['decryption']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1PaymentMethodsDecryptionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1PaymentMethodsPaymentMethodIdQueryKey(
  params: Parameters<(typeof client.v1)['payment-methods']>[0],
) {
  return ['v1', '/v1/payment-methods/{payment-method-id}', params] as const
}

export function getV1PaymentMethodsPaymentMethodIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['payment-methods']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['payment-methods']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PaymentMethodsPaymentMethodIdQueryKey>
  >({
    queryKey: getV1PaymentMethodsPaymentMethodIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['payment-methods'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1PaymentMethodsPaymentMethodId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1)['payment-methods']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentMethodsPaymentMethodIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['payment-methods']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1PaymentMethodsPaymentMethodIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutV1PaymentMethodsPaymentMethodIdMutationKey() {
  return ['v1', '/v1/payment-methods/{payment-method-id}', 'PUT'] as const
}

export function getPutV1PaymentMethodsPaymentMethodIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['payment-methods']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1)['payment-methods']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['payment-methods']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PaymentMethodsPaymentMethodIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['payment-methods'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1PaymentMethodsPaymentMethodId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['payment-methods']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v1)['payment-methods']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.v1)['payment-methods']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1PaymentMethodsPaymentMethodIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteV1PaymentMethodsPaymentMethodIdMutationKey() {
  return ['v1', '/v1/payment-methods/{payment-method-id}', 'DELETE'] as const
}

export function getDeleteV1PaymentMethodsPaymentMethodIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['payment-methods']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1)['payment-methods']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['payment-methods']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1PaymentMethodsPaymentMethodIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['payment-methods'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteV1PaymentMethodsPaymentMethodId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['payment-methods']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v1)['payment-methods']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.v1)['payment-methods']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1PaymentMethodsPaymentMethodIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1PaymentMethodsPaymentMethodIdAuthorizeMutationKey() {
  return ['v1', '/v1/payment-methods/{payment-method-id}/authorize', 'POST'] as const
}

export function getPostV1PaymentMethodsPaymentMethodIdAuthorizeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['authorize']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['payment-methods']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['authorize']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1)['payment-methods']>['authorize']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client.v1)['payment-methods']>['authorize']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PaymentMethodsPaymentMethodIdAuthorizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['payment-methods'](params).authorize.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1PaymentMethodsPaymentMethodIdAuthorize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['authorize']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['payment-methods']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['authorize']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1)['payment-methods']>['authorize']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1)['payment-methods']>['authorize']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1PaymentMethodsPaymentMethodIdAuthorizeMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1PaymentMethodsPaymentMethodIdProfilesQueryKey(
  params: Parameters<(typeof client.v1)['payment-methods']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['payment-methods']>['profiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/payment-methods/{payment-method-id}/profiles', params, keyArgs] as const
}

export function getV1PaymentMethodsPaymentMethodIdProfilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['profiles']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['payment-methods']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['payment-methods']>['profiles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['profiles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PaymentMethodsPaymentMethodIdProfilesQueryKey>
  >({
    queryKey: getV1PaymentMethodsPaymentMethodIdProfilesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['payment-methods'](params).profiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1PaymentMethodsPaymentMethodIdProfiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['profiles']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1)['payment-methods']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['profiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentMethodsPaymentMethodIdProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['payment-methods']>['profiles']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1PaymentMethodsPaymentMethodIdProfilesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostV1PaymentMethodsPaymentMethodIdProfilesMutationKey() {
  return ['v1', '/v1/payment-methods/{payment-method-id}/profiles', 'POST'] as const
}

export function getPostV1PaymentMethodsPaymentMethodIdProfilesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['profiles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['payment-methods']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['profiles']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1)['payment-methods']>['profiles']['post']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['payment-methods']>['profiles']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PaymentMethodsPaymentMethodIdProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['payment-methods'](params).profiles.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1PaymentMethodsPaymentMethodIdProfiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['profiles']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['payment-methods']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['profiles']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v1)['payment-methods']>['profiles']['post']>[0]
          options?: Parameters<
            ReturnType<(typeof client.v1)['payment-methods']>['profiles']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1PaymentMethodsPaymentMethodIdProfilesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1PaymentMethodsPaymentMethodIdProfilesProfileNumberCancelMutationKey() {
  return [
    'v1',
    '/v1/payment-methods/{payment-method-id}/profiles/{profile-number}/cancel',
    'POST',
  ] as const
}

export function getPostV1PaymentMethodsPaymentMethodIdProfilesProfileNumberCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['profiles']>['cancel']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1)['payment-methods']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['payment-methods']>['profiles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v1)['payment-methods']>['profiles']
          >['cancel']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['profiles']>['cancel']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['profiles']>['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PaymentMethodsPaymentMethodIdProfilesProfileNumberCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['payment-methods'](params)
        .profiles(params2)
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1PaymentMethodsPaymentMethodIdProfilesProfileNumberCancel<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['profiles']>['cancel']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['payment-methods']>[0],
  params2: () => Parameters<ReturnType<(typeof client.v1)['payment-methods']>['profiles']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v1)['payment-methods']>['profiles']
              >['cancel']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client.v1)['payment-methods']>['profiles']
            >['cancel']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.v1)['payment-methods']>['profiles']
            >['cancel']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostV1PaymentMethodsPaymentMethodIdProfilesProfileNumberCancelMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1PaymentMethodsPaymentMethodIdProfilesProfileNumberExpireMutationKey() {
  return [
    'v1',
    '/v1/payment-methods/{payment-method-id}/profiles/{profile-number}/expire',
    'POST',
  ] as const
}

export function getPostV1PaymentMethodsPaymentMethodIdProfilesProfileNumberExpireMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['profiles']>['expire']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1)['payment-methods']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['payment-methods']>['profiles']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v1)['payment-methods']>['profiles']
          >['expire']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['profiles']>['expire']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['profiles']>['expire']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PaymentMethodsPaymentMethodIdProfilesProfileNumberExpireMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['payment-methods'](params)
        .profiles(params2)
        .expire.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1PaymentMethodsPaymentMethodIdProfilesProfileNumberExpire<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['profiles']>['expire']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['payment-methods']>[0],
  params2: () => Parameters<ReturnType<(typeof client.v1)['payment-methods']>['profiles']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v1)['payment-methods']>['profiles']
              >['expire']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client.v1)['payment-methods']>['profiles']
            >['expire']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.v1)['payment-methods']>['profiles']
            >['expire']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostV1PaymentMethodsPaymentMethodIdProfilesProfileNumberExpireMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1PaymentMethodsPaymentMethodIdScrubMutationKey() {
  return ['v1', '/v1/payment-methods/{payment-method-id}/scrub', 'PUT'] as const
}

export function getPutV1PaymentMethodsPaymentMethodIdScrubMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['scrub']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['payment-methods']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['scrub']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1)['payment-methods']>['scrub']['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['payment-methods']>['scrub']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PaymentMethodsPaymentMethodIdScrubMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['payment-methods'](params).scrub.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1PaymentMethodsPaymentMethodIdScrub<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['scrub']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['payment-methods']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['scrub']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v1)['payment-methods']>['scrub']['put']>[0]
          options?: Parameters<ReturnType<(typeof client.v1)['payment-methods']>['scrub']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1PaymentMethodsPaymentMethodIdScrubMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1PaymentMethodsPaymentMethodIdVerifyMutationKey() {
  return ['v1', '/v1/payment-methods/{payment-method-id}/verify', 'PUT'] as const
}

export function getPutV1PaymentMethodsPaymentMethodIdVerifyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['verify']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['payment-methods']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['verify']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1)['payment-methods']>['verify']['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['payment-methods']>['verify']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PaymentMethodsPaymentMethodIdVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['payment-methods'](params).verify.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1PaymentMethodsPaymentMethodIdVerify<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['verify']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['payment-methods']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['verify']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v1)['payment-methods']>['verify']['put']>[0]
          options?: Parameters<
            ReturnType<(typeof client.v1)['payment-methods']>['verify']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1PaymentMethodsPaymentMethodIdVerifyMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1PaymentMethodsPaymentMethodIdVoidAuthorizeMutationKey() {
  return ['v1', '/v1/payment-methods/{payment-method-id}/voidAuthorize', 'POST'] as const
}

export function getPostV1PaymentMethodsPaymentMethodIdVoidAuthorizeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['voidAuthorize']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['payment-methods']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['voidAuthorize']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1)['payment-methods']>['voidAuthorize']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1)['payment-methods']>['voidAuthorize']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PaymentMethodsPaymentMethodIdVoidAuthorizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['payment-methods'](params).voidAuthorize.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1PaymentMethodsPaymentMethodIdVoidAuthorize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['voidAuthorize']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['payment-methods']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1)['payment-methods']>['voidAuthorize']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1)['payment-methods']>['voidAuthorize']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1)['payment-methods']>['voidAuthorize']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1PaymentMethodsPaymentMethodIdVoidAuthorizeMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1PaymentRunsQueryKey(
  options?: Parameters<(typeof client.v1)['payment-runs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/payment-runs', keyArgs] as const
}

export function getV1PaymentRunsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['payment-runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['payment-runs']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.v1)['payment-runs']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['payment-runs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PaymentRunsQueryKey>
  >({
    queryKey: getV1PaymentRunsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['payment-runs'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1PaymentRuns<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['payment-runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['payment-runs']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['payment-runs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['payment-runs']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1PaymentRunsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostV1PaymentRunsMutationKey() {
  return ['v1', '/v1/payment-runs', 'POST'] as const
}

export function getPostV1PaymentRunsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['payment-runs']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['payment-runs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['payment-runs']['post']>[0]
      options?: Parameters<(typeof client.v1)['payment-runs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PaymentRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['payment-runs'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1PaymentRuns<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['payment-runs']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['payment-runs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['payment-runs']['post']>[0]
          options?: Parameters<(typeof client.v1)['payment-runs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1PaymentRunsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1PaymentRunsPaymentRunIdQueryKey(
  params: Parameters<(typeof client.v1)['payment-runs']>[0],
) {
  return ['v1', '/v1/payment-runs/{paymentRunId}', params] as const
}

export function getV1PaymentRunsPaymentRunIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-runs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-runs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['payment-runs']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['payment-runs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-runs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PaymentRunsPaymentRunIdQueryKey>
  >({
    queryKey: getV1PaymentRunsPaymentRunIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['payment-runs'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1PaymentRunsPaymentRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-runs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-runs']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1)['payment-runs']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-runs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentRunsPaymentRunIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['payment-runs']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1PaymentRunsPaymentRunIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutV1PaymentRunsPaymentRunIdMutationKey() {
  return ['v1', '/v1/payment-runs/{paymentRunId}', 'PUT'] as const
}

export function getPutV1PaymentRunsPaymentRunIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-runs']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['payment-runs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-runs']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1)['payment-runs']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['payment-runs']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PaymentRunsPaymentRunIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['payment-runs'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1PaymentRunsPaymentRunId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-runs']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['payment-runs']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-runs']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v1)['payment-runs']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.v1)['payment-runs']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1PaymentRunsPaymentRunIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteV1PaymentRunsPaymentRunIdMutationKey() {
  return ['v1', '/v1/payment-runs/{paymentRunId}', 'DELETE'] as const
}

export function getDeleteV1PaymentRunsPaymentRunIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-runs']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['payment-runs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-runs']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1)['payment-runs']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['payment-runs']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1PaymentRunsPaymentRunIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['payment-runs'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteV1PaymentRunsPaymentRunId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-runs']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['payment-runs']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-runs']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v1)['payment-runs']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.v1)['payment-runs']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1PaymentRunsPaymentRunIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1PaymentRunsPaymentRunIdDataQueryKey(
  params: Parameters<(typeof client.v1)['payment-runs']>[0],
) {
  return ['v1', '/v1/payment-runs/{paymentRunId}/data', params] as const
}

export function getV1PaymentRunsPaymentRunIdDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-runs']>['data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-runs']>['data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['payment-runs']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['payment-runs']>['data']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-runs']>['data']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PaymentRunsPaymentRunIdDataQueryKey>
  >({
    queryKey: getV1PaymentRunsPaymentRunIdDataQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['payment-runs'](params).data.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1PaymentRunsPaymentRunIdData<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-runs']>['data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-runs']>['data']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1)['payment-runs']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-runs']>['data']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentRunsPaymentRunIdDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['payment-runs']>['data']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1PaymentRunsPaymentRunIdDataQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getV1PaymentRunsPaymentRunIdSummaryQueryKey(
  params: Parameters<(typeof client.v1)['payment-runs']>[0],
) {
  return ['v1', '/v1/payment-runs/{paymentRunId}/summary', params] as const
}

export function getV1PaymentRunsPaymentRunIdSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-runs']>['summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-runs']>['summary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['payment-runs']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['payment-runs']>['summary']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-runs']>['summary']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PaymentRunsPaymentRunIdSummaryQueryKey>
  >({
    queryKey: getV1PaymentRunsPaymentRunIdSummaryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['payment-runs'](params).summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1PaymentRunsPaymentRunIdSummary<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-runs']>['summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-runs']>['summary']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1)['payment-runs']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-runs']>['summary']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentRunsPaymentRunIdSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['payment-runs']>['summary']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1PaymentRunsPaymentRunIdSummaryQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getV1PaymentgatewaysQueryKey() {
  return ['v1', '/v1/paymentgateways'] as const
}

export function getV1PaymentgatewaysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.paymentgateways.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.paymentgateways.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.paymentgateways.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.paymentgateways.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1PaymentgatewaysQueryKey>
  >({
    queryKey: getV1PaymentgatewaysQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.paymentgateways.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1Paymentgateways<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.paymentgateways.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.paymentgateways.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.paymentgateways.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentgatewaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.paymentgateways.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1PaymentgatewaysQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getV1PaymentsQueryKey(options?: Parameters<typeof client.v1.payments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/payments', keyArgs] as const
}

export function getV1PaymentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.payments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.payments.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.payments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.payments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1PaymentsQueryKey>
  >({
    queryKey: getV1PaymentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.payments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1Payments<
  TData = Extract<Awaited<ReturnType<typeof client.v1.payments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.payments.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.payments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.payments.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1PaymentsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostV1PaymentsMutationKey() {
  return ['v1', '/v1/payments', 'POST'] as const
}

export function getPostV1PaymentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.payments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.payments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.payments.post>[0]
      options?: Parameters<typeof client.v1.payments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PaymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.payments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1Payments<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.payments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.payments.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.payments.post>[0]
          options?: Parameters<typeof client.v1.payments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1PaymentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1PaymentsPaymentIdQueryKey(params: Parameters<typeof client.v1.payments>[0]) {
  return ['v1', '/v1/payments/{paymentId}', params] as const
}

export function getV1PaymentsPaymentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.payments>[0],
  options?: Parameters<ReturnType<typeof client.v1.payments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.payments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PaymentsPaymentIdQueryKey>
  >({
    queryKey: getV1PaymentsPaymentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .payments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1PaymentsPaymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.payments>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.payments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentsPaymentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.payments>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1PaymentsPaymentIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutV1PaymentsPaymentIdMutationKey() {
  return ['v1', '/v1/payments/{paymentId}', 'PUT'] as const
}

export function getPutV1PaymentsPaymentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.payments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.payments>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.payments>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.payments>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PaymentsPaymentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.payments(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1PaymentsPaymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.payments>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.payments>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.payments>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.payments>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1PaymentsPaymentIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteV1PaymentsPaymentIdMutationKey() {
  return ['v1', '/v1/payments/{paymentId}', 'DELETE'] as const
}

export function getDeleteV1PaymentsPaymentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.payments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.payments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.payments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.payments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1PaymentsPaymentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.payments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteV1PaymentsPaymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.payments>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.payments>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.payments>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.payments>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1PaymentsPaymentIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1PaymentsPaymentIdApplyMutationKey() {
  return ['v1', '/v1/payments/{paymentId}/apply', 'PUT'] as const
}

export function getPutV1PaymentsPaymentIdApplyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['apply']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.payments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.payments>['apply']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.payments>['apply']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.payments>['apply']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PaymentsPaymentIdApplyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.payments(params).apply.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1PaymentsPaymentIdApply<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['apply']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.payments>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.payments>['apply']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.payments>['apply']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.payments>['apply']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1PaymentsPaymentIdApplyMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1PaymentsPaymentIdCancelMutationKey() {
  return ['v1', '/v1/payments/{paymentId}/cancel', 'PUT'] as const
}

export function getPutV1PaymentsPaymentIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.payments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.payments>['cancel']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.payments>['cancel']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.payments>['cancel']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PaymentsPaymentIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.payments(params).cancel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1PaymentsPaymentIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.payments>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.payments>['cancel']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.payments>['cancel']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.payments>['cancel']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1PaymentsPaymentIdCancelMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1PaymentsPaymentIdPartsQueryKey(
  params: Parameters<typeof client.v1.payments>[0],
  options?: Parameters<ReturnType<typeof client.v1.payments>['parts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/payments/{paymentId}/parts', params, keyArgs] as const
}

export function getV1PaymentsPaymentIdPartsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['parts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['parts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.payments>[0],
  options?: Parameters<ReturnType<typeof client.v1.payments>['parts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.payments>['parts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PaymentsPaymentIdPartsQueryKey>
  >({
    queryKey: getV1PaymentsPaymentIdPartsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .payments(params)
        .parts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1PaymentsPaymentIdParts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['parts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['parts']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.payments>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.payments>['parts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentsPaymentIdPartsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.payments>['parts']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1PaymentsPaymentIdPartsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getV1PaymentsPaymentIdPartsPartidQueryKey(
  params: Parameters<typeof client.v1.payments>[0],
  params2: Parameters<ReturnType<typeof client.v1.payments>['parts']>[0],
) {
  return ['v1', '/v1/payments/{paymentId}/parts/{partid}', params, params2] as const
}

export function getV1PaymentsPaymentIdPartsPartidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.payments>['parts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.payments>['parts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.payments>[0],
  params2: Parameters<ReturnType<typeof client.v1.payments>['parts']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.payments>['parts']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.payments>['parts']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PaymentsPaymentIdPartsPartidQueryKey>
  >({
    queryKey: getV1PaymentsPaymentIdPartsPartidQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .payments(params)
        .parts(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1PaymentsPaymentIdPartsPartid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.payments>['parts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.payments>['parts']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.payments>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.payments>['parts']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.payments>['parts']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentsPaymentIdPartsPartidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.payments>['parts']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1PaymentsPaymentIdPartsPartidQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getV1PaymentsPaymentIdPartsPartidItempartsQueryKey(
  params: Parameters<typeof client.v1.payments>[0],
  params2: Parameters<ReturnType<typeof client.v1.payments>['parts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.payments>['parts']>['itemparts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/payments/{paymentId}/parts/{partid}/itemparts',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1PaymentsPaymentIdPartsPartidItempartsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.payments>['parts']>['itemparts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.payments>['parts']>['itemparts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.payments>[0],
  params2: Parameters<ReturnType<typeof client.v1.payments>['parts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.payments>['parts']>['itemparts']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.payments>['parts']>['itemparts']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PaymentsPaymentIdPartsPartidItempartsQueryKey>
  >({
    queryKey: getV1PaymentsPaymentIdPartsPartidItempartsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .payments(params)
        .parts(params2)
        .itemparts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1PaymentsPaymentIdPartsPartidItemparts<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.payments>['parts']>['itemparts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.payments>['parts']>['itemparts']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.payments>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.payments>['parts']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.payments>['parts']>['itemparts']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentsPaymentIdPartsPartidItempartsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.payments>['parts']>['itemparts']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1PaymentsPaymentIdPartsPartidItempartsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getV1PaymentsPaymentIdPartsPartidItempartsItempartidQueryKey(
  params: Parameters<typeof client.v1.payments>[0],
  params2: Parameters<ReturnType<typeof client.v1.payments>['parts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.payments>['parts']>['itemparts']>[0],
) {
  return [
    'v1',
    '/v1/payments/{paymentId}/parts/{partid}/itemparts/{itempartid}',
    params,
    params2,
    params3,
  ] as const
}

export function getV1PaymentsPaymentIdPartsPartidItempartsItempartidQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.payments>['parts']>['itemparts']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.payments>['parts']>['itemparts']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.payments>[0],
  params2: Parameters<ReturnType<typeof client.v1.payments>['parts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.payments>['parts']>['itemparts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.payments>['parts']>['itemparts']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v1.payments>['parts']>['itemparts']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PaymentsPaymentIdPartsPartidItempartsItempartidQueryKey>
  >({
    queryKey: getV1PaymentsPaymentIdPartsPartidItempartsItempartidQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .payments(params)
        .parts(params2)
        .itemparts(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1PaymentsPaymentIdPartsPartidItempartsItempartid<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.payments>['parts']>['itemparts']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.payments>['parts']>['itemparts']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.payments>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.payments>['parts']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.v1.payments>['parts']>['itemparts']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.payments>['parts']>['itemparts']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentsPaymentIdPartsPartidItempartsItempartidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.payments>['parts']>['itemparts']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1PaymentsPaymentIdPartsPartidItempartsItempartidQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostV1PaymentsPaymentIdRefundsMutationKey() {
  return ['v1', '/v1/payments/{paymentId}/refunds', 'POST'] as const
}

export function getPostV1PaymentsPaymentIdRefundsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['refunds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.payments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.payments>['refunds']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.payments>['refunds']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.payments>['refunds']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PaymentsPaymentIdRefundsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.payments(params).refunds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1PaymentsPaymentIdRefunds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['refunds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.payments>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.payments>['refunds']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.payments>['refunds']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.payments>['refunds']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1PaymentsPaymentIdRefundsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1PaymentsPaymentIdTransferMutationKey() {
  return ['v1', '/v1/payments/{paymentId}/transfer', 'PUT'] as const
}

export function getPutV1PaymentsPaymentIdTransferMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['transfer']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.payments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.payments>['transfer']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.payments>['transfer']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.payments>['transfer']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PaymentsPaymentIdTransferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.payments(params).transfer.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1PaymentsPaymentIdTransfer<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['transfer']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.payments>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.payments>['transfer']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.payments>['transfer']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.payments>['transfer']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1PaymentsPaymentIdTransferMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1PaymentsPaymentIdUnapplyMutationKey() {
  return ['v1', '/v1/payments/{paymentId}/unapply', 'PUT'] as const
}

export function getPutV1PaymentsPaymentIdUnapplyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['unapply']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.payments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.payments>['unapply']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.payments>['unapply']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.payments>['unapply']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PaymentsPaymentIdUnapplyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.payments(params).unapply.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1PaymentsPaymentIdUnapply<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments>['unapply']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.payments>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.payments>['unapply']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.payments>['unapply']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.payments>['unapply']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1PaymentsPaymentIdUnapplyMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1QuotesDocumentMutationKey() {
  return ['v1', '/v1/quotes/document', 'POST'] as const
}

export function getPostV1QuotesDocumentMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.quotes.document.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.quotes.document.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.quotes.document.post>[0]
      options?: Parameters<typeof client.v1.quotes.document.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1QuotesDocumentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.quotes.document.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1QuotesDocument<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.quotes.document.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.quotes.document.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.quotes.document.post>[0]
          options?: Parameters<typeof client.v1.quotes.document.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1QuotesDocumentMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1RampsRampNumberQueryKey(params: Parameters<typeof client.v1.ramps>[0]) {
  return ['v1', '/v1/ramps/{rampNumber}', params] as const
}

export function getV1RampsRampNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.ramps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.ramps>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.ramps>[0],
  options?: Parameters<ReturnType<typeof client.v1.ramps>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.ramps>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1RampsRampNumberQueryKey>
  >({
    queryKey: getV1RampsRampNumberQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .ramps(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1RampsRampNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.ramps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.ramps>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v1.ramps>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.ramps>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RampsRampNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.ramps>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1RampsRampNumberQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getV1RampsRampNumberRampMetricsQueryKey(
  params: Parameters<typeof client.v1.ramps>[0],
) {
  return ['v1', '/v1/ramps/{rampNumber}/ramp-metrics', params] as const
}

export function getV1RampsRampNumberRampMetricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.ramps>['ramp-metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.ramps>['ramp-metrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.ramps>[0],
  options?: Parameters<ReturnType<typeof client.v1.ramps>['ramp-metrics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.ramps>['ramp-metrics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1RampsRampNumberRampMetricsQueryKey>
  >({
    queryKey: getV1RampsRampNumberRampMetricsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .ramps(params)
        ['ramp-metrics'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1RampsRampNumberRampMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.ramps>['ramp-metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.ramps>['ramp-metrics']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.ramps>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.ramps>['ramp-metrics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RampsRampNumberRampMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.ramps>['ramp-metrics']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1RampsRampNumberRampMetricsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getV1RateplanProductIdProductRatePlanQueryKey(
  params: Parameters<typeof client.v1.rateplan>[0],
  options?: Parameters<ReturnType<typeof client.v1.rateplan>['productRatePlan']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/rateplan/{product_id}/productRatePlan', params, keyArgs] as const
}

export function getV1RateplanProductIdProductRatePlanQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.rateplan>['productRatePlan']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.rateplan>['productRatePlan']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.rateplan>[0],
  options?: Parameters<ReturnType<typeof client.v1.rateplan>['productRatePlan']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.rateplan>['productRatePlan']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1RateplanProductIdProductRatePlanQueryKey>
  >({
    queryKey: getV1RateplanProductIdProductRatePlanQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .rateplan(params)
        .productRatePlan.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1RateplanProductIdProductRatePlan<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.rateplan>['productRatePlan']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.rateplan>['productRatePlan']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.rateplan>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.rateplan>['productRatePlan']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RateplanProductIdProductRatePlanQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.rateplan>['productRatePlan']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1RateplanProductIdProductRatePlanQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getV1RefundsQueryKey(options?: Parameters<typeof client.v1.refunds.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/refunds', keyArgs] as const
}

export function getV1RefundsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.refunds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.refunds.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.refunds.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.refunds.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1RefundsQueryKey>
  >({
    queryKey: getV1RefundsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.refunds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1Refunds<
  TData = Extract<Awaited<ReturnType<typeof client.v1.refunds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.refunds.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.refunds.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1RefundsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.refunds.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1RefundsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostV1RefundsRefundIdReconcileMutationKey() {
  return ['v1', '/v1/refunds/{refund-id}/reconcile', 'POST'] as const
}

export function getPostV1RefundsRefundIdReconcileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.refunds>['reconcile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.refunds>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.refunds>['reconcile']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.refunds>['reconcile']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.refunds>['reconcile']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RefundsRefundIdReconcileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.refunds(params).reconcile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1RefundsRefundIdReconcile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.refunds>['reconcile']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.refunds>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.refunds>['reconcile']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.refunds>['reconcile']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.refunds>['reconcile']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1RefundsRefundIdReconcileMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1RefundsRefundIdQueryKey(params: Parameters<typeof client.v1.refunds>[0]) {
  return ['v1', '/v1/refunds/{refundId}', params] as const
}

export function getV1RefundsRefundIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.refunds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.refunds>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.refunds>[0],
  options?: Parameters<ReturnType<typeof client.v1.refunds>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.refunds>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1RefundsRefundIdQueryKey>
  >({
    queryKey: getV1RefundsRefundIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .refunds(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1RefundsRefundId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.refunds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.refunds>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v1.refunds>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.refunds>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RefundsRefundIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.refunds>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1RefundsRefundIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutV1RefundsRefundIdMutationKey() {
  return ['v1', '/v1/refunds/{refundId}', 'PUT'] as const
}

export function getPutV1RefundsRefundIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.refunds>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.refunds>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.refunds>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.refunds>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.refunds>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1RefundsRefundIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.refunds(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1RefundsRefundId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.refunds>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.refunds>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.refunds>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.refunds>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.refunds>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1RefundsRefundIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteV1RefundsRefundIdMutationKey() {
  return ['v1', '/v1/refunds/{refundId}', 'DELETE'] as const
}

export function getDeleteV1RefundsRefundIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.refunds>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.refunds>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.refunds>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.refunds>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.refunds>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1RefundsRefundIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.refunds(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteV1RefundsRefundId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.refunds>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.refunds>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.refunds>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.refunds>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.refunds>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1RefundsRefundIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1RefundsRefundIdCancelMutationKey() {
  return ['v1', '/v1/refunds/{refundId}/cancel', 'PUT'] as const
}

export function getPutV1RefundsRefundIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.refunds>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.refunds>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.refunds>['cancel']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.refunds>['cancel']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.refunds>['cancel']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1RefundsRefundIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.refunds(params).cancel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1RefundsRefundIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.refunds>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.refunds>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.refunds>['cancel']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.refunds>['cancel']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.refunds>['cancel']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1RefundsRefundIdCancelMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1RefundsRefundIdPartsQueryKey(params: Parameters<typeof client.v1.refunds>[0]) {
  return ['v1', '/v1/refunds/{refundId}/parts', params] as const
}

export function getV1RefundsRefundIdPartsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.refunds>['parts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.refunds>['parts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.refunds>[0],
  options?: Parameters<ReturnType<typeof client.v1.refunds>['parts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.refunds>['parts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1RefundsRefundIdPartsQueryKey>
  >({
    queryKey: getV1RefundsRefundIdPartsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .refunds(params)
        .parts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1RefundsRefundIdParts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.refunds>['parts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.refunds>['parts']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.refunds>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.refunds>['parts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RefundsRefundIdPartsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.refunds>['parts']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1RefundsRefundIdPartsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getV1RefundsRefundIdPartsRefundpartidQueryKey(
  params: Parameters<typeof client.v1.refunds>[0],
  params2: Parameters<ReturnType<typeof client.v1.refunds>['parts']>[0],
) {
  return ['v1', '/v1/refunds/{refundId}/parts/{refundpartid}', params, params2] as const
}

export function getV1RefundsRefundIdPartsRefundpartidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.refunds>['parts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.refunds>['parts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.refunds>[0],
  params2: Parameters<ReturnType<typeof client.v1.refunds>['parts']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.refunds>['parts']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.refunds>['parts']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1RefundsRefundIdPartsRefundpartidQueryKey>
  >({
    queryKey: getV1RefundsRefundIdPartsRefundpartidQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .refunds(params)
        .parts(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1RefundsRefundIdPartsRefundpartid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.refunds>['parts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.refunds>['parts']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.refunds>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.refunds>['parts']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.refunds>['parts']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RefundsRefundIdPartsRefundpartidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.refunds>['parts']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1RefundsRefundIdPartsRefundpartidQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getV1RefundsRefundIdPartsRefundpartidItempartsQueryKey(
  params: Parameters<typeof client.v1.refunds>[0],
  params2: Parameters<ReturnType<typeof client.v1.refunds>['parts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.refunds>['parts']>['itemparts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/refunds/{refundId}/parts/{refundpartid}/itemparts',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1RefundsRefundIdPartsRefundpartidItempartsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.refunds>['parts']>['itemparts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.refunds>['parts']>['itemparts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.refunds>[0],
  params2: Parameters<ReturnType<typeof client.v1.refunds>['parts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.refunds>['parts']>['itemparts']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.refunds>['parts']>['itemparts']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1RefundsRefundIdPartsRefundpartidItempartsQueryKey>
  >({
    queryKey: getV1RefundsRefundIdPartsRefundpartidItempartsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .refunds(params)
        .parts(params2)
        .itemparts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1RefundsRefundIdPartsRefundpartidItemparts<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.refunds>['parts']>['itemparts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.refunds>['parts']>['itemparts']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.refunds>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.refunds>['parts']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.refunds>['parts']>['itemparts']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RefundsRefundIdPartsRefundpartidItempartsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.refunds>['parts']>['itemparts']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1RefundsRefundIdPartsRefundpartidItempartsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getV1RefundsRefundIdPartsRefundpartidItempartsItempartidQueryKey(
  params: Parameters<typeof client.v1.refunds>[0],
  params2: Parameters<ReturnType<typeof client.v1.refunds>['parts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.refunds>['parts']>['itemparts']>[0],
) {
  return [
    'v1',
    '/v1/refunds/{refundId}/parts/{refundpartid}/itemparts/{itempartid}',
    params,
    params2,
    params3,
  ] as const
}

export function getV1RefundsRefundIdPartsRefundpartidItempartsItempartidQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.refunds>['parts']>['itemparts']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.refunds>['parts']>['itemparts']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.refunds>[0],
  params2: Parameters<ReturnType<typeof client.v1.refunds>['parts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.refunds>['parts']>['itemparts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v1.refunds>['parts']>['itemparts']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v1.refunds>['parts']>['itemparts']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1RefundsRefundIdPartsRefundpartidItempartsItempartidQueryKey>
  >({
    queryKey: getV1RefundsRefundIdPartsRefundpartidItempartsItempartidQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .refunds(params)
        .parts(params2)
        .itemparts(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1RefundsRefundIdPartsRefundpartidItempartsItempartid<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.refunds>['parts']>['itemparts']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.refunds>['parts']>['itemparts']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.refunds>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.refunds>['parts']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.v1.refunds>['parts']>['itemparts']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.refunds>['parts']>['itemparts']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RefundsRefundIdPartsRefundpartidItempartsItempartidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.refunds>['parts']>['itemparts']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1RefundsRefundIdPartsRefundpartidItempartsItempartidQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getV1RevenueEventsRevenueSchedulesRsNumberQueryKey(
  params: Parameters<(typeof client.v1)['revenue-events']['revenue-schedules']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1)['revenue-events']['revenue-schedules']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/revenue-events/revenue-schedules/{rs-number}', params, keyArgs] as const
}

export function getV1RevenueEventsRevenueSchedulesRsNumberQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-events']['revenue-schedules']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-events']['revenue-schedules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['revenue-events']['revenue-schedules']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1)['revenue-events']['revenue-schedules']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1)['revenue-events']['revenue-schedules']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1RevenueEventsRevenueSchedulesRsNumberQueryKey>
  >({
    queryKey: getV1RevenueEventsRevenueSchedulesRsNumberQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['revenue-events']
        ['revenue-schedules'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1RevenueEventsRevenueSchedulesRsNumber<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-events']['revenue-schedules']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-events']['revenue-schedules']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1)['revenue-events']['revenue-schedules']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1)['revenue-events']['revenue-schedules']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RevenueEventsRevenueSchedulesRsNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1)['revenue-events']['revenue-schedules']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1RevenueEventsRevenueSchedulesRsNumberQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getV1RevenueEventsEventNumberQueryKey(
  params: Parameters<(typeof client.v1)['revenue-events']>[0],
) {
  return ['v1', '/v1/revenue-events/{event-number}', params] as const
}

export function getV1RevenueEventsEventNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['revenue-events']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['revenue-events']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['revenue-events']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['revenue-events']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['revenue-events']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1RevenueEventsEventNumberQueryKey>
  >({
    queryKey: getV1RevenueEventsEventNumberQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['revenue-events'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1RevenueEventsEventNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['revenue-events']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['revenue-events']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1)['revenue-events']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['revenue-events']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RevenueEventsEventNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['revenue-events']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1RevenueEventsEventNumberQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getV1RevenueItemsChargeRevenueSummariesCrsNumberQueryKey(
  params: Parameters<(typeof client.v1)['revenue-items']['charge-revenue-summaries']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1)['revenue-items']['charge-revenue-summaries']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/revenue-items/charge-revenue-summaries/{crs-number}', params, keyArgs] as const
}

export function getV1RevenueItemsChargeRevenueSummariesCrsNumberQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-items']['charge-revenue-summaries']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-items']['charge-revenue-summaries']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['revenue-items']['charge-revenue-summaries']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1)['revenue-items']['charge-revenue-summaries']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v1)['revenue-items']['charge-revenue-summaries']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1RevenueItemsChargeRevenueSummariesCrsNumberQueryKey>
  >({
    queryKey: getV1RevenueItemsChargeRevenueSummariesCrsNumberQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['revenue-items']
        ['charge-revenue-summaries'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1RevenueItemsChargeRevenueSummariesCrsNumber<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-items']['charge-revenue-summaries']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-items']['charge-revenue-summaries']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1)['revenue-items']['charge-revenue-summaries']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1)['revenue-items']['charge-revenue-summaries']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RevenueItemsChargeRevenueSummariesCrsNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1)['revenue-items']['charge-revenue-summaries']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1RevenueItemsChargeRevenueSummariesCrsNumberQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getV1RevenueItemsRevenueEventsEventNumberQueryKey(
  params: Parameters<(typeof client.v1)['revenue-items']['revenue-events']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['revenue-items']['revenue-events']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/revenue-items/revenue-events/{event-number}', params, keyArgs] as const
}

export function getV1RevenueItemsRevenueEventsEventNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['revenue-items']['revenue-events']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-items']['revenue-events']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['revenue-items']['revenue-events']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['revenue-items']['revenue-events']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['revenue-items']['revenue-events']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1RevenueItemsRevenueEventsEventNumberQueryKey>
  >({
    queryKey: getV1RevenueItemsRevenueEventsEventNumberQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['revenue-items']
        ['revenue-events'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1RevenueItemsRevenueEventsEventNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['revenue-items']['revenue-events']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-items']['revenue-events']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1)['revenue-items']['revenue-events']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1)['revenue-items']['revenue-events']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RevenueItemsRevenueEventsEventNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1)['revenue-items']['revenue-events']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1RevenueItemsRevenueEventsEventNumberQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutV1RevenueItemsRevenueEventsEventNumberMutationKey() {
  return ['v1', '/v1/revenue-items/revenue-events/{event-number}', 'PUT'] as const
}

export function getPutV1RevenueItemsRevenueEventsEventNumberMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-items']['revenue-events']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['revenue-items']['revenue-events']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['revenue-items']['revenue-events']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1)['revenue-items']['revenue-events']>['put']>[0]
      options?: Parameters<
        ReturnType<(typeof client.v1)['revenue-items']['revenue-events']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1RevenueItemsRevenueEventsEventNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['revenue-items']
        ['revenue-events'](params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1RevenueItemsRevenueEventsEventNumber<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-items']['revenue-events']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['revenue-items']['revenue-events']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1)['revenue-items']['revenue-events']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1)['revenue-items']['revenue-events']>['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1)['revenue-items']['revenue-events']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1RevenueItemsRevenueEventsEventNumberMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1RevenueItemsRevenueSchedulesRsNumberQueryKey(
  params: Parameters<(typeof client.v1)['revenue-items']['revenue-schedules']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1)['revenue-items']['revenue-schedules']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/revenue-items/revenue-schedules/{rs-number}', params, keyArgs] as const
}

export function getV1RevenueItemsRevenueSchedulesRsNumberQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-items']['revenue-schedules']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-items']['revenue-schedules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['revenue-items']['revenue-schedules']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1)['revenue-items']['revenue-schedules']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1)['revenue-items']['revenue-schedules']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1RevenueItemsRevenueSchedulesRsNumberQueryKey>
  >({
    queryKey: getV1RevenueItemsRevenueSchedulesRsNumberQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['revenue-items']
        ['revenue-schedules'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1RevenueItemsRevenueSchedulesRsNumber<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-items']['revenue-schedules']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-items']['revenue-schedules']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1)['revenue-items']['revenue-schedules']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1)['revenue-items']['revenue-schedules']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RevenueItemsRevenueSchedulesRsNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1)['revenue-items']['revenue-schedules']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1RevenueItemsRevenueSchedulesRsNumberQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPutV1RevenueItemsRevenueSchedulesRsNumberMutationKey() {
  return ['v1', '/v1/revenue-items/revenue-schedules/{rs-number}', 'PUT'] as const
}

export function getPutV1RevenueItemsRevenueSchedulesRsNumberMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-items']['revenue-schedules']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['revenue-items']['revenue-schedules']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1)['revenue-items']['revenue-schedules']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1)['revenue-items']['revenue-schedules']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1)['revenue-items']['revenue-schedules']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1RevenueItemsRevenueSchedulesRsNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['revenue-items']
        ['revenue-schedules'](params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1RevenueItemsRevenueSchedulesRsNumber<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-items']['revenue-schedules']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['revenue-items']['revenue-schedules']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1)['revenue-items']['revenue-schedules']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1)['revenue-items']['revenue-schedules']>['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1)['revenue-items']['revenue-schedules']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1RevenueItemsRevenueSchedulesRsNumberMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1RevenueRecognitionRulesProductChargesChargeKeyQueryKey(
  params: Parameters<(typeof client.v1)['revenue-recognition-rules']['product-charges']>[0],
) {
  return ['v1', '/v1/revenue-recognition-rules/product-charges/{charge-key}', params] as const
}

export function getV1RevenueRecognitionRulesProductChargesChargeKeyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1)['revenue-recognition-rules']['product-charges']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1)['revenue-recognition-rules']['product-charges']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['revenue-recognition-rules']['product-charges']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1)['revenue-recognition-rules']['product-charges']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v1)['revenue-recognition-rules']['product-charges']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1RevenueRecognitionRulesProductChargesChargeKeyQueryKey>
  >({
    queryKey: getV1RevenueRecognitionRulesProductChargesChargeKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['revenue-recognition-rules']
        ['product-charges'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1RevenueRecognitionRulesProductChargesChargeKey<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1)['revenue-recognition-rules']['product-charges']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1)['revenue-recognition-rules']['product-charges']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1)['revenue-recognition-rules']['product-charges']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1)['revenue-recognition-rules']['product-charges']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RevenueRecognitionRulesProductChargesChargeKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1)['revenue-recognition-rules']['product-charges']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1RevenueRecognitionRulesProductChargesChargeKeyQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getV1RevenueRecognitionRulesSubscriptionChargesChargeKeyQueryKey(
  params: Parameters<(typeof client.v1)['revenue-recognition-rules']['subscription-charges']>[0],
) {
  return ['v1', '/v1/revenue-recognition-rules/subscription-charges/{charge-key}', params] as const
}

export function getV1RevenueRecognitionRulesSubscriptionChargesChargeKeyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1)['revenue-recognition-rules']['subscription-charges']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1)['revenue-recognition-rules']['subscription-charges']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['revenue-recognition-rules']['subscription-charges']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1)['revenue-recognition-rules']['subscription-charges']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v1)['revenue-recognition-rules']['subscription-charges']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1RevenueRecognitionRulesSubscriptionChargesChargeKeyQueryKey>
  >({
    queryKey: getV1RevenueRecognitionRulesSubscriptionChargesChargeKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['revenue-recognition-rules']
        ['subscription-charges'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1RevenueRecognitionRulesSubscriptionChargesChargeKey<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1)['revenue-recognition-rules']['subscription-charges']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1)['revenue-recognition-rules']['subscription-charges']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<
    (typeof client.v1)['revenue-recognition-rules']['subscription-charges']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v1)['revenue-recognition-rules']['subscription-charges']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RevenueRecognitionRulesSubscriptionChargesChargeKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1)['revenue-recognition-rules']['subscription-charges']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1RevenueRecognitionRulesSubscriptionChargesChargeKeyQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getV1RevenueSchedulesCreditMemoItemsCmiIdQueryKey(
  params: Parameters<(typeof client.v1)['revenue-schedules']['credit-memo-items']>[0],
) {
  return ['v1', '/v1/revenue-schedules/credit-memo-items/{cmi-id}', params] as const
}

export function getV1RevenueSchedulesCreditMemoItemsCmiIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']['credit-memo-items']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']['credit-memo-items']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['revenue-schedules']['credit-memo-items']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1)['revenue-schedules']['credit-memo-items']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']['credit-memo-items']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1RevenueSchedulesCreditMemoItemsCmiIdQueryKey>
  >({
    queryKey: getV1RevenueSchedulesCreditMemoItemsCmiIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['revenue-schedules']
        ['credit-memo-items'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1RevenueSchedulesCreditMemoItemsCmiId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']['credit-memo-items']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']['credit-memo-items']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1)['revenue-schedules']['credit-memo-items']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1)['revenue-schedules']['credit-memo-items']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RevenueSchedulesCreditMemoItemsCmiIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1)['revenue-schedules']['credit-memo-items']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1RevenueSchedulesCreditMemoItemsCmiIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostV1RevenueSchedulesCreditMemoItemsCmiIdMutationKey() {
  return ['v1', '/v1/revenue-schedules/credit-memo-items/{cmi-id}', 'POST'] as const
}

export function getPostV1RevenueSchedulesCreditMemoItemsCmiIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']['credit-memo-items']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['revenue-schedules']['credit-memo-items']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']['credit-memo-items']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1)['revenue-schedules']['credit-memo-items']>['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1)['revenue-schedules']['credit-memo-items']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RevenueSchedulesCreditMemoItemsCmiIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['revenue-schedules']
        ['credit-memo-items'](params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1RevenueSchedulesCreditMemoItemsCmiId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']['credit-memo-items']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['revenue-schedules']['credit-memo-items']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1)['revenue-schedules']['credit-memo-items']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1)['revenue-schedules']['credit-memo-items']>['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1)['revenue-schedules']['credit-memo-items']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1RevenueSchedulesCreditMemoItemsCmiIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1RevenueSchedulesCreditMemoItemsCmiIdDistributeRevenueWithDateRangeMutationKey() {
  return [
    'v1',
    '/v1/revenue-schedules/credit-memo-items/{cmi-id}/distribute-revenue-with-date-range',
    'POST',
  ] as const
}

export function getPostV1RevenueSchedulesCreditMemoItemsCmiIdDistributeRevenueWithDateRangeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1)['revenue-schedules']['credit-memo-items']
        >['distribute-revenue-with-date-range']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['revenue-schedules']['credit-memo-items']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v1)['revenue-schedules']['credit-memo-items']
          >['distribute-revenue-with-date-range']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.v1)['revenue-schedules']['credit-memo-items']
        >['distribute-revenue-with-date-range']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.v1)['revenue-schedules']['credit-memo-items']
        >['distribute-revenue-with-date-range']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV1RevenueSchedulesCreditMemoItemsCmiIdDistributeRevenueWithDateRangeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['revenue-schedules']
        ['credit-memo-items'](params)
        ['distribute-revenue-with-date-range'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1RevenueSchedulesCreditMemoItemsCmiIdDistributeRevenueWithDateRange<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1)['revenue-schedules']['credit-memo-items']
        >['distribute-revenue-with-date-range']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['revenue-schedules']['credit-memo-items']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v1)['revenue-schedules']['credit-memo-items']
              >['distribute-revenue-with-date-range']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.v1)['revenue-schedules']['credit-memo-items']
            >['distribute-revenue-with-date-range']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.v1)['revenue-schedules']['credit-memo-items']
            >['distribute-revenue-with-date-range']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostV1RevenueSchedulesCreditMemoItemsCmiIdDistributeRevenueWithDateRangeMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1RevenueSchedulesDebitMemoItemsDmiIdQueryKey(
  params: Parameters<(typeof client.v1)['revenue-schedules']['debit-memo-items']>[0],
) {
  return ['v1', '/v1/revenue-schedules/debit-memo-items/{dmi-id}', params] as const
}

export function getV1RevenueSchedulesDebitMemoItemsDmiIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']['debit-memo-items']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']['debit-memo-items']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['revenue-schedules']['debit-memo-items']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1)['revenue-schedules']['debit-memo-items']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']['debit-memo-items']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1RevenueSchedulesDebitMemoItemsDmiIdQueryKey>
  >({
    queryKey: getV1RevenueSchedulesDebitMemoItemsDmiIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['revenue-schedules']
        ['debit-memo-items'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1RevenueSchedulesDebitMemoItemsDmiId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']['debit-memo-items']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']['debit-memo-items']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1)['revenue-schedules']['debit-memo-items']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1)['revenue-schedules']['debit-memo-items']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RevenueSchedulesDebitMemoItemsDmiIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1)['revenue-schedules']['debit-memo-items']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1RevenueSchedulesDebitMemoItemsDmiIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostV1RevenueSchedulesDebitMemoItemsDmiIdMutationKey() {
  return ['v1', '/v1/revenue-schedules/debit-memo-items/{dmi-id}', 'POST'] as const
}

export function getPostV1RevenueSchedulesDebitMemoItemsDmiIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']['debit-memo-items']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['revenue-schedules']['debit-memo-items']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']['debit-memo-items']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1)['revenue-schedules']['debit-memo-items']>['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1)['revenue-schedules']['debit-memo-items']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RevenueSchedulesDebitMemoItemsDmiIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['revenue-schedules']
        ['debit-memo-items'](params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1RevenueSchedulesDebitMemoItemsDmiId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']['debit-memo-items']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['revenue-schedules']['debit-memo-items']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1)['revenue-schedules']['debit-memo-items']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1)['revenue-schedules']['debit-memo-items']>['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1)['revenue-schedules']['debit-memo-items']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1RevenueSchedulesDebitMemoItemsDmiIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1RevenueSchedulesDebitMemoItemsDmiIdDistributeRevenueWithDateRangeMutationKey() {
  return [
    'v1',
    '/v1/revenue-schedules/debit-memo-items/{dmi-id}/distribute-revenue-with-date-range',
    'POST',
  ] as const
}

export function getPostV1RevenueSchedulesDebitMemoItemsDmiIdDistributeRevenueWithDateRangeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1)['revenue-schedules']['debit-memo-items']
        >['distribute-revenue-with-date-range']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['revenue-schedules']['debit-memo-items']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v1)['revenue-schedules']['debit-memo-items']
          >['distribute-revenue-with-date-range']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.v1)['revenue-schedules']['debit-memo-items']
        >['distribute-revenue-with-date-range']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.v1)['revenue-schedules']['debit-memo-items']
        >['distribute-revenue-with-date-range']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV1RevenueSchedulesDebitMemoItemsDmiIdDistributeRevenueWithDateRangeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['revenue-schedules']
        ['debit-memo-items'](params)
        ['distribute-revenue-with-date-range'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1RevenueSchedulesDebitMemoItemsDmiIdDistributeRevenueWithDateRange<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1)['revenue-schedules']['debit-memo-items']
        >['distribute-revenue-with-date-range']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['revenue-schedules']['debit-memo-items']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v1)['revenue-schedules']['debit-memo-items']
              >['distribute-revenue-with-date-range']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.v1)['revenue-schedules']['debit-memo-items']
            >['distribute-revenue-with-date-range']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.v1)['revenue-schedules']['debit-memo-items']
            >['distribute-revenue-with-date-range']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostV1RevenueSchedulesDebitMemoItemsDmiIdDistributeRevenueWithDateRangeMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1RevenueSchedulesInvoiceItemAdjustmentsInvoiceItemAdjKeyQueryKey(
  params: Parameters<(typeof client.v1)['revenue-schedules']['invoice-item-adjustments']>[0],
) {
  return [
    'v1',
    '/v1/revenue-schedules/invoice-item-adjustments/{invoice-item-adj-key}',
    params,
  ] as const
}

export function getV1RevenueSchedulesInvoiceItemAdjustmentsInvoiceItemAdjKeyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1)['revenue-schedules']['invoice-item-adjustments']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1)['revenue-schedules']['invoice-item-adjustments']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['revenue-schedules']['invoice-item-adjustments']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1)['revenue-schedules']['invoice-item-adjustments']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v1)['revenue-schedules']['invoice-item-adjustments']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1RevenueSchedulesInvoiceItemAdjustmentsInvoiceItemAdjKeyQueryKey>
  >({
    queryKey: getV1RevenueSchedulesInvoiceItemAdjustmentsInvoiceItemAdjKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['revenue-schedules']
        ['invoice-item-adjustments'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1RevenueSchedulesInvoiceItemAdjustmentsInvoiceItemAdjKey<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1)['revenue-schedules']['invoice-item-adjustments']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1)['revenue-schedules']['invoice-item-adjustments']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1)['revenue-schedules']['invoice-item-adjustments']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1)['revenue-schedules']['invoice-item-adjustments']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RevenueSchedulesInvoiceItemAdjustmentsInvoiceItemAdjKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1)['revenue-schedules']['invoice-item-adjustments']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1RevenueSchedulesInvoiceItemAdjustmentsInvoiceItemAdjKeyQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostV1RevenueSchedulesInvoiceItemAdjustmentsInvoiceItemAdjKeyMutationKey() {
  return [
    'v1',
    '/v1/revenue-schedules/invoice-item-adjustments/{invoice-item-adj-key}',
    'POST',
  ] as const
}

export function getPostV1RevenueSchedulesInvoiceItemAdjustmentsInvoiceItemAdjKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1)['revenue-schedules']['invoice-item-adjustments']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['revenue-schedules']['invoice-item-adjustments']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v1)['revenue-schedules']['invoice-item-adjustments']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1)['revenue-schedules']['invoice-item-adjustments']>['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1)['revenue-schedules']['invoice-item-adjustments']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RevenueSchedulesInvoiceItemAdjustmentsInvoiceItemAdjKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['revenue-schedules']
        ['invoice-item-adjustments'](params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1RevenueSchedulesInvoiceItemAdjustmentsInvoiceItemAdjKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1)['revenue-schedules']['invoice-item-adjustments']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['revenue-schedules']['invoice-item-adjustments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v1)['revenue-schedules']['invoice-item-adjustments']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1)['revenue-schedules']['invoice-item-adjustments']>['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1)['revenue-schedules']['invoice-item-adjustments']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostV1RevenueSchedulesInvoiceItemAdjustmentsInvoiceItemAdjKeyMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1RevenueSchedulesInvoiceItemAdjustmentsInvoiceItemAdjKeyDistributeRevenueWithDateRangeMutationKey() {
  return [
    'v1',
    '/v1/revenue-schedules/invoice-item-adjustments/{invoice-item-adj-key}/distribute-revenue-with-date-range',
    'POST',
  ] as const
}

export function getPostV1RevenueSchedulesInvoiceItemAdjustmentsInvoiceItemAdjKeyDistributeRevenueWithDateRangeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1)['revenue-schedules']['invoice-item-adjustments']
        >['distribute-revenue-with-date-range']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['revenue-schedules']['invoice-item-adjustments']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v1)['revenue-schedules']['invoice-item-adjustments']
          >['distribute-revenue-with-date-range']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.v1)['revenue-schedules']['invoice-item-adjustments']
        >['distribute-revenue-with-date-range']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.v1)['revenue-schedules']['invoice-item-adjustments']
        >['distribute-revenue-with-date-range']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV1RevenueSchedulesInvoiceItemAdjustmentsInvoiceItemAdjKeyDistributeRevenueWithDateRangeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['revenue-schedules']
        ['invoice-item-adjustments'](params)
        ['distribute-revenue-with-date-range'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1RevenueSchedulesInvoiceItemAdjustmentsInvoiceItemAdjKeyDistributeRevenueWithDateRange<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1)['revenue-schedules']['invoice-item-adjustments']
        >['distribute-revenue-with-date-range']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['revenue-schedules']['invoice-item-adjustments']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v1)['revenue-schedules']['invoice-item-adjustments']
              >['distribute-revenue-with-date-range']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.v1)['revenue-schedules']['invoice-item-adjustments']
            >['distribute-revenue-with-date-range']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.v1)['revenue-schedules']['invoice-item-adjustments']
            >['distribute-revenue-with-date-range']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostV1RevenueSchedulesInvoiceItemAdjustmentsInvoiceItemAdjKeyDistributeRevenueWithDateRangeMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1RevenueSchedulesInvoiceItemsInvoiceItemIdQueryKey(
  params: Parameters<(typeof client.v1)['revenue-schedules']['invoice-items']>[0],
) {
  return ['v1', '/v1/revenue-schedules/invoice-items/{invoice-item-id}', params] as const
}

export function getV1RevenueSchedulesInvoiceItemsInvoiceItemIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']['invoice-items']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']['invoice-items']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['revenue-schedules']['invoice-items']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1)['revenue-schedules']['invoice-items']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']['invoice-items']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1RevenueSchedulesInvoiceItemsInvoiceItemIdQueryKey>
  >({
    queryKey: getV1RevenueSchedulesInvoiceItemsInvoiceItemIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['revenue-schedules']
        ['invoice-items'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1RevenueSchedulesInvoiceItemsInvoiceItemId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']['invoice-items']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']['invoice-items']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1)['revenue-schedules']['invoice-items']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']['invoice-items']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RevenueSchedulesInvoiceItemsInvoiceItemIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1)['revenue-schedules']['invoice-items']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1RevenueSchedulesInvoiceItemsInvoiceItemIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostV1RevenueSchedulesInvoiceItemsInvoiceItemIdMutationKey() {
  return ['v1', '/v1/revenue-schedules/invoice-items/{invoice-item-id}', 'POST'] as const
}

export function getPostV1RevenueSchedulesInvoiceItemsInvoiceItemIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']['invoice-items']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['revenue-schedules']['invoice-items']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']['invoice-items']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1)['revenue-schedules']['invoice-items']>['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1)['revenue-schedules']['invoice-items']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RevenueSchedulesInvoiceItemsInvoiceItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['revenue-schedules']
        ['invoice-items'](params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1RevenueSchedulesInvoiceItemsInvoiceItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']['invoice-items']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['revenue-schedules']['invoice-items']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']['invoice-items']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1)['revenue-schedules']['invoice-items']>['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1)['revenue-schedules']['invoice-items']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1RevenueSchedulesInvoiceItemsInvoiceItemIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1RevenueSchedulesInvoiceItemsInvoiceItemIdDistributeRevenueWithDateRangeMutationKey() {
  return [
    'v1',
    '/v1/revenue-schedules/invoice-items/{invoice-item-id}/distribute-revenue-with-date-range',
    'POST',
  ] as const
}

export function getPostV1RevenueSchedulesInvoiceItemsInvoiceItemIdDistributeRevenueWithDateRangeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1)['revenue-schedules']['invoice-items']
        >['distribute-revenue-with-date-range']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['revenue-schedules']['invoice-items']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v1)['revenue-schedules']['invoice-items']
          >['distribute-revenue-with-date-range']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.v1)['revenue-schedules']['invoice-items']
        >['distribute-revenue-with-date-range']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.v1)['revenue-schedules']['invoice-items']
        >['distribute-revenue-with-date-range']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV1RevenueSchedulesInvoiceItemsInvoiceItemIdDistributeRevenueWithDateRangeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['revenue-schedules']
        ['invoice-items'](params)
        ['distribute-revenue-with-date-range'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1RevenueSchedulesInvoiceItemsInvoiceItemIdDistributeRevenueWithDateRange<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1)['revenue-schedules']['invoice-items']
        >['distribute-revenue-with-date-range']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['revenue-schedules']['invoice-items']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v1)['revenue-schedules']['invoice-items']
              >['distribute-revenue-with-date-range']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.v1)['revenue-schedules']['invoice-items']
            >['distribute-revenue-with-date-range']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.v1)['revenue-schedules']['invoice-items']
            >['distribute-revenue-with-date-range']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostV1RevenueSchedulesInvoiceItemsInvoiceItemIdDistributeRevenueWithDateRangeMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1RevenueSchedulesProductChargesChargeKeyAccountKeyQueryKey(
  params: Parameters<(typeof client.v1)['revenue-schedules']['product-charges']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['revenue-schedules']['product-charges']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']['product-charges']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/revenue-schedules/product-charges/{charge-key}/{account-key}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1RevenueSchedulesProductChargesChargeKeyAccountKeyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']['product-charges']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']['product-charges']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['revenue-schedules']['product-charges']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['revenue-schedules']['product-charges']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']['product-charges']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']['product-charges']>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1RevenueSchedulesProductChargesChargeKeyAccountKeyQueryKey>
  >({
    queryKey: getV1RevenueSchedulesProductChargesChargeKeyAccountKeyQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['revenue-schedules']
        ['product-charges'](params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1RevenueSchedulesProductChargesChargeKeyAccountKey<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']['product-charges']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']['product-charges']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1)['revenue-schedules']['product-charges']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client.v1)['revenue-schedules']['product-charges']>
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v1)['revenue-schedules']['product-charges']>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RevenueSchedulesProductChargesChargeKeyAccountKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']['product-charges']>>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1RevenueSchedulesProductChargesChargeKeyAccountKeyQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getV1RevenueSchedulesSubscriptionChargesChargeKeyQueryKey(
  params: Parameters<(typeof client.v1)['revenue-schedules']['subscription-charges']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1)['revenue-schedules']['subscription-charges']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/revenue-schedules/subscription-charges/{charge-key}', params, keyArgs] as const
}

export function getV1RevenueSchedulesSubscriptionChargesChargeKeyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']['subscription-charges']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']['subscription-charges']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['revenue-schedules']['subscription-charges']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1)['revenue-schedules']['subscription-charges']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v1)['revenue-schedules']['subscription-charges']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1RevenueSchedulesSubscriptionChargesChargeKeyQueryKey>
  >({
    queryKey: getV1RevenueSchedulesSubscriptionChargesChargeKeyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['revenue-schedules']
        ['subscription-charges'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1RevenueSchedulesSubscriptionChargesChargeKey<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']['subscription-charges']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']['subscription-charges']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1)['revenue-schedules']['subscription-charges']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1)['revenue-schedules']['subscription-charges']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RevenueSchedulesSubscriptionChargesChargeKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1)['revenue-schedules']['subscription-charges']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1RevenueSchedulesSubscriptionChargesChargeKeyQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostV1RevenueSchedulesSubscriptionChargesChargeKeyMutationKey() {
  return ['v1', '/v1/revenue-schedules/subscription-charges/{charge-key}', 'POST'] as const
}

export function getPostV1RevenueSchedulesSubscriptionChargesChargeKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1)['revenue-schedules']['subscription-charges']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['revenue-schedules']['subscription-charges']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v1)['revenue-schedules']['subscription-charges']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1)['revenue-schedules']['subscription-charges']>['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1)['revenue-schedules']['subscription-charges']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RevenueSchedulesSubscriptionChargesChargeKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['revenue-schedules']
        ['subscription-charges'](params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1RevenueSchedulesSubscriptionChargesChargeKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1)['revenue-schedules']['subscription-charges']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['revenue-schedules']['subscription-charges']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1)['revenue-schedules']['subscription-charges']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1)['revenue-schedules']['subscription-charges']>['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1)['revenue-schedules']['subscription-charges']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1RevenueSchedulesSubscriptionChargesChargeKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1RevenueSchedulesRsNumberQueryKey(
  params: Parameters<(typeof client.v1)['revenue-schedules']>[0],
) {
  return ['v1', '/v1/revenue-schedules/{rs-number}', params] as const
}

export function getV1RevenueSchedulesRsNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['revenue-schedules']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['revenue-schedules']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1RevenueSchedulesRsNumberQueryKey>
  >({
    queryKey: getV1RevenueSchedulesRsNumberQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['revenue-schedules'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1RevenueSchedulesRsNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1)['revenue-schedules']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RevenueSchedulesRsNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['revenue-schedules']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1RevenueSchedulesRsNumberQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteV1RevenueSchedulesRsNumberMutationKey() {
  return ['v1', '/v1/revenue-schedules/{rs-number}', 'DELETE'] as const
}

export function getDeleteV1RevenueSchedulesRsNumberMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['revenue-schedules']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1)['revenue-schedules']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['revenue-schedules']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1RevenueSchedulesRsNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['revenue-schedules'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteV1RevenueSchedulesRsNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['revenue-schedules']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v1)['revenue-schedules']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.v1)['revenue-schedules']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1RevenueSchedulesRsNumberMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1RevenueSchedulesRsNumberBasicInformationMutationKey() {
  return ['v1', '/v1/revenue-schedules/{rs-number}/basic-information', 'PUT'] as const
}

export function getPutV1RevenueSchedulesRsNumberBasicInformationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']>['basic-information']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['revenue-schedules']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']>['basic-information']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1)['revenue-schedules']>['basic-information']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1)['revenue-schedules']>['basic-information']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1RevenueSchedulesRsNumberBasicInformationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['revenue-schedules'](params)['basic-information'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1RevenueSchedulesRsNumberBasicInformation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['revenue-schedules']>['basic-information']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['revenue-schedules']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v1)['revenue-schedules']>['basic-information']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v1)['revenue-schedules']>['basic-information']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1)['revenue-schedules']>['basic-information']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1RevenueSchedulesRsNumberBasicInformationMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1RevenueSchedulesRsNumberDistributeRevenueAcrossAccountingPeriodsMutationKey() {
  return [
    'v1',
    '/v1/revenue-schedules/{rs-number}/distribute-revenue-across-accounting-periods',
    'PUT',
  ] as const
}

export function getPutV1RevenueSchedulesRsNumberDistributeRevenueAcrossAccountingPeriodsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1)['revenue-schedules']
        >['distribute-revenue-across-accounting-periods']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['revenue-schedules']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v1)['revenue-schedules']
          >['distribute-revenue-across-accounting-periods']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.v1)['revenue-schedules']
        >['distribute-revenue-across-accounting-periods']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.v1)['revenue-schedules']
        >['distribute-revenue-across-accounting-periods']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutV1RevenueSchedulesRsNumberDistributeRevenueAcrossAccountingPeriodsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['revenue-schedules'](params)[
        'distribute-revenue-across-accounting-periods'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1RevenueSchedulesRsNumberDistributeRevenueAcrossAccountingPeriods<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1)['revenue-schedules']
        >['distribute-revenue-across-accounting-periods']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['revenue-schedules']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v1)['revenue-schedules']
              >['distribute-revenue-across-accounting-periods']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.v1)['revenue-schedules']
            >['distribute-revenue-across-accounting-periods']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.v1)['revenue-schedules']
            >['distribute-revenue-across-accounting-periods']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutV1RevenueSchedulesRsNumberDistributeRevenueAcrossAccountingPeriodsMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1RevenueSchedulesRsNumberDistributeRevenueOnSpecificDateMutationKey() {
  return [
    'v1',
    '/v1/revenue-schedules/{rs-number}/distribute-revenue-on-specific-date',
    'PUT',
  ] as const
}

export function getPutV1RevenueSchedulesRsNumberDistributeRevenueOnSpecificDateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1)['revenue-schedules']
        >['distribute-revenue-on-specific-date']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['revenue-schedules']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v1)['revenue-schedules']
          >['distribute-revenue-on-specific-date']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.v1)['revenue-schedules']
        >['distribute-revenue-on-specific-date']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.v1)['revenue-schedules']
        >['distribute-revenue-on-specific-date']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1RevenueSchedulesRsNumberDistributeRevenueOnSpecificDateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['revenue-schedules'](params)[
        'distribute-revenue-on-specific-date'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1RevenueSchedulesRsNumberDistributeRevenueOnSpecificDate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1)['revenue-schedules']
        >['distribute-revenue-on-specific-date']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['revenue-schedules']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v1)['revenue-schedules']
              >['distribute-revenue-on-specific-date']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.v1)['revenue-schedules']
            >['distribute-revenue-on-specific-date']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.v1)['revenue-schedules']
            >['distribute-revenue-on-specific-date']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutV1RevenueSchedulesRsNumberDistributeRevenueOnSpecificDateMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1RevenueSchedulesRsNumberDistributeRevenueWithDateRangeMutationKey() {
  return [
    'v1',
    '/v1/revenue-schedules/{rs-number}/distribute-revenue-with-date-range',
    'PUT',
  ] as const
}

export function getPutV1RevenueSchedulesRsNumberDistributeRevenueWithDateRangeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1)['revenue-schedules']
        >['distribute-revenue-with-date-range']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['revenue-schedules']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v1)['revenue-schedules']
          >['distribute-revenue-with-date-range']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.v1)['revenue-schedules']
        >['distribute-revenue-with-date-range']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.v1)['revenue-schedules']
        >['distribute-revenue-with-date-range']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1RevenueSchedulesRsNumberDistributeRevenueWithDateRangeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['revenue-schedules'](params)[
        'distribute-revenue-with-date-range'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1RevenueSchedulesRsNumberDistributeRevenueWithDateRange<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1)['revenue-schedules']
        >['distribute-revenue-with-date-range']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['revenue-schedules']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v1)['revenue-schedules']
              >['distribute-revenue-with-date-range']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.v1)['revenue-schedules']
            >['distribute-revenue-with-date-range']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.v1)['revenue-schedules']
            >['distribute-revenue-with-date-range']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutV1RevenueSchedulesRsNumberDistributeRevenueWithDateRangeMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1RevproAccountingCodesMutationKey() {
  return ['v1', '/v1/revpro-accounting-codes', 'PUT'] as const
}

export function getPutV1RevproAccountingCodesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['revpro-accounting-codes']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['revpro-accounting-codes']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['revpro-accounting-codes']['put']>[0]
      options: Parameters<(typeof client.v1)['revpro-accounting-codes']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1RevproAccountingCodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['revpro-accounting-codes'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1RevproAccountingCodes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['revpro-accounting-codes']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['revpro-accounting-codes']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['revpro-accounting-codes']['put']>[0]
          options: Parameters<(typeof client.v1)['revpro-accounting-codes']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1RevproAccountingCodesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1RsaSignaturesMutationKey() {
  return ['v1', '/v1/rsa-signatures', 'POST'] as const
}

export function getPostV1RsaSignaturesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['rsa-signatures']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['rsa-signatures']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['rsa-signatures']['post']>[0]
      options?: Parameters<(typeof client.v1)['rsa-signatures']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RsaSignaturesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['rsa-signatures'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1RsaSignatures<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['rsa-signatures']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['rsa-signatures']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['rsa-signatures']['post']>[0]
          options?: Parameters<(typeof client.v1)['rsa-signatures']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1RsaSignaturesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostV1RsaSignaturesDecryptMutationKey() {
  return ['v1', '/v1/rsa-signatures/decrypt', 'POST'] as const
}

export function getPostV1RsaSignaturesDecryptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['rsa-signatures']['decrypt']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['rsa-signatures']['decrypt']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['rsa-signatures']['decrypt']['post']>[0]
      options?: Parameters<(typeof client.v1)['rsa-signatures']['decrypt']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RsaSignaturesDecryptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['rsa-signatures'].decrypt.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1RsaSignaturesDecrypt<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['rsa-signatures']['decrypt']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['rsa-signatures']['decrypt']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['rsa-signatures']['decrypt']['post']>[0]
          options?: Parameters<(typeof client.v1)['rsa-signatures']['decrypt']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1RsaSignaturesDecryptMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1SequenceSetsQueryKey(
  options?: Parameters<(typeof client.v1)['sequence-sets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/sequence-sets', keyArgs] as const
}

export function getV1SequenceSetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['sequence-sets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['sequence-sets']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.v1)['sequence-sets']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['sequence-sets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1SequenceSetsQueryKey>
  >({
    queryKey: getV1SequenceSetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['sequence-sets'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1SequenceSets<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['sequence-sets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['sequence-sets']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['sequence-sets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SequenceSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['sequence-sets']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1SequenceSetsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostV1SequenceSetsMutationKey() {
  return ['v1', '/v1/sequence-sets', 'POST'] as const
}

export function getPostV1SequenceSetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['sequence-sets']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['sequence-sets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['sequence-sets']['post']>[0]
      options?: Parameters<(typeof client.v1)['sequence-sets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SequenceSetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['sequence-sets'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1SequenceSets<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['sequence-sets']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['sequence-sets']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['sequence-sets']['post']>[0]
          options?: Parameters<(typeof client.v1)['sequence-sets']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1SequenceSetsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1SequenceSetsIdQueryKey(
  params: Parameters<(typeof client.v1)['sequence-sets']>[0],
) {
  return ['v1', '/v1/sequence-sets/{id}', params] as const
}

export function getV1SequenceSetsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['sequence-sets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['sequence-sets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['sequence-sets']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['sequence-sets']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['sequence-sets']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1SequenceSetsIdQueryKey>
  >({
    queryKey: getV1SequenceSetsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['sequence-sets'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectV1SequenceSetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['sequence-sets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['sequence-sets']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1)['sequence-sets']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['sequence-sets']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SequenceSetsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['sequence-sets']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1SequenceSetsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutV1SequenceSetsIdMutationKey() {
  return ['v1', '/v1/sequence-sets/{id}', 'PUT'] as const
}

export function getPutV1SequenceSetsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['sequence-sets']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['sequence-sets']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['sequence-sets']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1)['sequence-sets']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['sequence-sets']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1SequenceSetsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['sequence-sets'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1SequenceSetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['sequence-sets']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['sequence-sets']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['sequence-sets']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v1)['sequence-sets']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.v1)['sequence-sets']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1SequenceSetsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteV1SequenceSetsIdMutationKey() {
  return ['v1', '/v1/sequence-sets/{id}', 'DELETE'] as const
}

export function getDeleteV1SequenceSetsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['sequence-sets']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['sequence-sets']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['sequence-sets']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1)['sequence-sets']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['sequence-sets']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1SequenceSetsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['sequence-sets'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteV1SequenceSetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['sequence-sets']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['sequence-sets']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['sequence-sets']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v1)['sequence-sets']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.v1)['sequence-sets']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1SequenceSetsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1SettingsFinanceRevenueAutomationStartDateQueryKey() {
  return ['v1', '/v1/settings/finance/revenue-automation-start-date'] as const
}

export function getV1SettingsFinanceRevenueAutomationStartDateQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.v1.settings.finance)['revenue-automation-start-date']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.settings.finance)['revenue-automation-start-date']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.v1.settings.finance)['revenue-automation-start-date']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.v1.settings.finance)['revenue-automation-start-date']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1SettingsFinanceRevenueAutomationStartDateQueryKey>
  >({
    queryKey: getV1SettingsFinanceRevenueAutomationStartDateQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.settings.finance['revenue-automation-start-date'].get(
        { ...options, fetch: { ...options?.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  })
}

export function injectV1SettingsFinanceRevenueAutomationStartDate<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.v1.settings.finance)['revenue-automation-start-date']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.settings.finance)['revenue-automation-start-date']['get']>
    >['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.v1.settings.finance)['revenue-automation-start-date']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SettingsFinanceRevenueAutomationStartDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.v1.settings.finance)['revenue-automation-start-date']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1SettingsFinanceRevenueAutomationStartDateQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostV1SubscriptionsMutationKey() {
  return ['v1', '/v1/subscriptions', 'POST'] as const
}

export function getPostV1SubscriptionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.subscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.subscriptions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.subscriptions.post>[0]
      options?: Parameters<typeof client.v1.subscriptions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.subscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1Subscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.subscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.subscriptions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.subscriptions.post>[0]
          options?: Parameters<typeof client.v1.subscriptions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1SubscriptionsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1SubscriptionsAccountsAccountKeyQueryKey(
  params: Parameters<typeof client.v1.subscriptions.accounts>[0],
  options?: Parameters<ReturnType<typeof client.v1.subscriptions.accounts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/subscriptions/accounts/{account-key}', params, keyArgs] as const
}

export function getV1SubscriptionsAccountsAccountKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.subscriptions.accounts>[0],
  options?: Parameters<ReturnType<typeof client.v1.subscriptions.accounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions.accounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1SubscriptionsAccountsAccountKeyQueryKey>
  >({
    queryKey: getV1SubscriptionsAccountsAccountKeyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.subscriptions
        .accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1SubscriptionsAccountsAccountKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions.accounts>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.subscriptions.accounts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SubscriptionsAccountsAccountKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.subscriptions.accounts>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1SubscriptionsAccountsAccountKeyQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostV1SubscriptionsPreviewMutationKey() {
  return ['v1', '/v1/subscriptions/preview', 'POST'] as const
}

export function getPostV1SubscriptionsPreviewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.subscriptions.preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.subscriptions.preview.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.subscriptions.preview.post>[0]
      options?: Parameters<typeof client.v1.subscriptions.preview.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SubscriptionsPreviewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.subscriptions.preview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1SubscriptionsPreview<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.subscriptions.preview.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.subscriptions.preview.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.subscriptions.preview.post>[0]
          options?: Parameters<typeof client.v1.subscriptions.preview.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1SubscriptionsPreviewMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1SubscriptionsSubscriptionKeyQueryKey(
  params: Parameters<typeof client.v1.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.v1.subscriptions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/subscriptions/{subscription-key}', params, keyArgs] as const
}

export function getV1SubscriptionsSubscriptionKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.v1.subscriptions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1SubscriptionsSubscriptionKeyQueryKey>
  >({
    queryKey: getV1SubscriptionsSubscriptionKeyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .subscriptions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1SubscriptionsSubscriptionKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.subscriptions>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SubscriptionsSubscriptionKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.subscriptions>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1SubscriptionsSubscriptionKeyQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutV1SubscriptionsSubscriptionKeyMutationKey() {
  return ['v1', '/v1/subscriptions/{subscription-key}', 'PUT'] as const
}

export function getPutV1SubscriptionsSubscriptionKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.subscriptions>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.subscriptions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1SubscriptionsSubscriptionKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.subscriptions(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1SubscriptionsSubscriptionKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.subscriptions>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.subscriptions>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.subscriptions>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1SubscriptionsSubscriptionKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1SubscriptionsSubscriptionKeyCancelMutationKey() {
  return ['v1', '/v1/subscriptions/{subscription-key}/cancel', 'PUT'] as const
}

export function getPutV1SubscriptionsSubscriptionKeyCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['cancel']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.subscriptions>['cancel']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.subscriptions>['cancel']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1SubscriptionsSubscriptionKeyCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.subscriptions(params).cancel.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1SubscriptionsSubscriptionKeyCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['cancel']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.subscriptions>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['cancel']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.subscriptions>['cancel']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.subscriptions>['cancel']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1SubscriptionsSubscriptionKeyCancelMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1SubscriptionsSubscriptionKeyRenewMutationKey() {
  return ['v1', '/v1/subscriptions/{subscription-key}/renew', 'PUT'] as const
}

export function getPutV1SubscriptionsSubscriptionKeyRenewMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['renew']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['renew']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.subscriptions>['renew']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.subscriptions>['renew']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1SubscriptionsSubscriptionKeyRenewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.subscriptions(params).renew.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1SubscriptionsSubscriptionKeyRenew<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['renew']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.subscriptions>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['renew']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.subscriptions>['renew']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.subscriptions>['renew']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1SubscriptionsSubscriptionKeyRenewMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1SubscriptionsSubscriptionKeyResumeMutationKey() {
  return ['v1', '/v1/subscriptions/{subscription-key}/resume', 'PUT'] as const
}

export function getPutV1SubscriptionsSubscriptionKeyResumeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['resume']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['resume']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.subscriptions>['resume']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.subscriptions>['resume']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1SubscriptionsSubscriptionKeyResumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.subscriptions(params).resume.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1SubscriptionsSubscriptionKeyResume<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['resume']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.subscriptions>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['resume']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.subscriptions>['resume']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.subscriptions>['resume']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1SubscriptionsSubscriptionKeyResumeMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1SubscriptionsSubscriptionKeySuspendMutationKey() {
  return ['v1', '/v1/subscriptions/{subscription-key}/suspend', 'PUT'] as const
}

export function getPutV1SubscriptionsSubscriptionKeySuspendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['suspend']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['suspend']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.subscriptions>['suspend']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.subscriptions>['suspend']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1SubscriptionsSubscriptionKeySuspendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.subscriptions(params).suspend.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1SubscriptionsSubscriptionKeySuspend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['suspend']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.subscriptions>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['suspend']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.subscriptions>['suspend']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.subscriptions>['suspend']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1SubscriptionsSubscriptionKeySuspendMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1SubscriptionsSubscriptionKeyVersionsVersionQueryKey(
  params: Parameters<typeof client.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.v1.subscriptions>['versions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.subscriptions>['versions']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/subscriptions/{subscription-key}/versions/{version}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1SubscriptionsSubscriptionKeyVersionsVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.subscriptions>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.subscriptions>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.v1.subscriptions>['versions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.subscriptions>['versions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v1.subscriptions>['versions']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1SubscriptionsSubscriptionKeyVersionsVersionQueryKey>
  >({
    queryKey: getV1SubscriptionsSubscriptionKeyVersionsVersionQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .subscriptions(params)
        .versions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1SubscriptionsSubscriptionKeyVersionsVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.subscriptions>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.subscriptions>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.subscriptions>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.subscriptions>['versions']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v1.subscriptions>['versions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SubscriptionsSubscriptionKeyVersionsVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.subscriptions>['versions']>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1SubscriptionsSubscriptionKeyVersionsVersionQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getV1SubscriptionsSubscriptionKeyRampMetricsQueryKey(
  params: Parameters<typeof client.v1.subscriptions>[0],
) {
  return ['v1', '/v1/subscriptions/{subscriptionKey}/ramp-metrics', params] as const
}

export function getV1SubscriptionsSubscriptionKeyRampMetricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['ramp-metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['ramp-metrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.v1.subscriptions>['ramp-metrics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['ramp-metrics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1SubscriptionsSubscriptionKeyRampMetricsQueryKey>
  >({
    queryKey: getV1SubscriptionsSubscriptionKeyRampMetricsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .subscriptions(params)
        ['ramp-metrics'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1SubscriptionsSubscriptionKeyRampMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['ramp-metrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['ramp-metrics']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.subscriptions>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['ramp-metrics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SubscriptionsSubscriptionKeyRampMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.subscriptions>['ramp-metrics']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1SubscriptionsSubscriptionKeyRampMetricsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getV1SubscriptionsSubscriptionKeyRampsQueryKey(
  params: Parameters<typeof client.v1.subscriptions>[0],
) {
  return ['v1', '/v1/subscriptions/{subscriptionKey}/ramps', params] as const
}

export function getV1SubscriptionsSubscriptionKeyRampsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['ramps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['ramps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.v1.subscriptions>['ramps']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['ramps']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1SubscriptionsSubscriptionKeyRampsQueryKey>
  >({
    queryKey: getV1SubscriptionsSubscriptionKeyRampsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .subscriptions(params)
        .ramps.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1SubscriptionsSubscriptionKeyRamps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['ramps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['ramps']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.subscriptions>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['ramps']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1SubscriptionsSubscriptionKeyRampsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.subscriptions>['ramps']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1SubscriptionsSubscriptionKeyRampsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutV1SubscriptionsSubscriptionNumberCustomFieldsMutationKey() {
  return ['v1', '/v1/subscriptions/{subscriptionNumber}/customFields', 'PUT'] as const
}

export function getPutV1SubscriptionsSubscriptionNumberCustomFieldsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['customFields']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['customFields']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.subscriptions>['customFields']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.subscriptions>['customFields']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1SubscriptionsSubscriptionNumberCustomFieldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.subscriptions(params).customFields.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1SubscriptionsSubscriptionNumberCustomFields<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['customFields']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.subscriptions>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['customFields']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.subscriptions>['customFields']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.subscriptions>['customFields']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1SubscriptionsSubscriptionNumberCustomFieldsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1SubscriptionsSubscriptionNumberVersionsVersionCustomFieldsMutationKey() {
  return [
    'v1',
    '/v1/subscriptions/{subscriptionNumber}/versions/{version}/customFields',
    'PUT',
  ] as const
}

export function getPutV1SubscriptionsSubscriptionNumberVersionsVersionCustomFieldsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.subscriptions>['versions']>['customFields']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.subscriptions>[0],
  params2: Parameters<ReturnType<typeof client.v1.subscriptions>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.subscriptions>['versions']>['customFields']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.subscriptions>['versions']>['customFields']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.subscriptions>['versions']>['customFields']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1SubscriptionsSubscriptionNumberVersionsVersionCustomFieldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .subscriptions(params)
        .versions(params2)
        .customFields.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1SubscriptionsSubscriptionNumberVersionsVersionCustomFields<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.subscriptions>['versions']>['customFields']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.subscriptions>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.subscriptions>['versions']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.subscriptions>['versions']
              >['customFields']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.subscriptions>['versions']
            >['customFields']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v1.subscriptions>['versions']
            >['customFields']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutV1SubscriptionsSubscriptionNumberVersionsVersionCustomFieldsMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1TaxationitemsIdQueryKey(
  params: Parameters<typeof client.v1.taxationitems>[0],
) {
  return ['v1', '/v1/taxationitems/{id}', params] as const
}

export function getV1TaxationitemsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.taxationitems>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.taxationitems>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.taxationitems>[0],
  options?: Parameters<ReturnType<typeof client.v1.taxationitems>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.taxationitems>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1TaxationitemsIdQueryKey>
  >({
    queryKey: getV1TaxationitemsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .taxationitems(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1TaxationitemsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.taxationitems>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.taxationitems>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.taxationitems>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.taxationitems>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TaxationitemsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.taxationitems>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1TaxationitemsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPutV1TaxationitemsIdMutationKey() {
  return ['v1', '/v1/taxationitems/{id}', 'PUT'] as const
}

export function getPutV1TaxationitemsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.taxationitems>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.taxationitems>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.taxationitems>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.taxationitems>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.taxationitems>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1TaxationitemsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.taxationitems(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1TaxationitemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.taxationitems>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.taxationitems>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.taxationitems>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.taxationitems>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.taxationitems>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1TaxationitemsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getDeleteV1TaxationitemsIdMutationKey() {
  return ['v1', '/v1/taxationitems/{id}', 'DELETE'] as const
}

export function getDeleteV1TaxationitemsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.taxationitems>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.taxationitems>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.taxationitems>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.taxationitems>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.taxationitems>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TaxationitemsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.taxationitems(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteV1TaxationitemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.taxationitems>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.taxationitems>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.taxationitems>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.taxationitems>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.taxationitems>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1TaxationitemsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1TransactionsInvoicesAccountsAccountKeyQueryKey(
  params: Parameters<typeof client.v1.transactions.invoices.accounts>[0],
  options?: Parameters<ReturnType<typeof client.v1.transactions.invoices.accounts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/transactions/invoices/accounts/{account-key}', params, keyArgs] as const
}

export function getV1TransactionsInvoicesAccountsAccountKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.transactions.invoices.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.transactions.invoices.accounts>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.transactions.invoices.accounts>[0],
  options?: Parameters<ReturnType<typeof client.v1.transactions.invoices.accounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.transactions.invoices.accounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1TransactionsInvoicesAccountsAccountKeyQueryKey>
  >({
    queryKey: getV1TransactionsInvoicesAccountsAccountKeyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.transactions.invoices
        .accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1TransactionsInvoicesAccountsAccountKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.transactions.invoices.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.transactions.invoices.accounts>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.transactions.invoices.accounts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.transactions.invoices.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TransactionsInvoicesAccountsAccountKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.transactions.invoices.accounts>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1TransactionsInvoicesAccountsAccountKeyQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getV1TransactionsPaymentsAccountsAccountKeyQueryKey(
  params: Parameters<typeof client.v1.transactions.payments.accounts>[0],
  options?: Parameters<ReturnType<typeof client.v1.transactions.payments.accounts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/transactions/payments/accounts/{account-key}', params, keyArgs] as const
}

export function getV1TransactionsPaymentsAccountsAccountKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.transactions.payments.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.transactions.payments.accounts>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.transactions.payments.accounts>[0],
  options?: Parameters<ReturnType<typeof client.v1.transactions.payments.accounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.transactions.payments.accounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1TransactionsPaymentsAccountsAccountKeyQueryKey>
  >({
    queryKey: getV1TransactionsPaymentsAccountsAccountKeyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.transactions.payments
        .accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1TransactionsPaymentsAccountsAccountKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.transactions.payments.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.transactions.payments.accounts>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.transactions.payments.accounts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.transactions.payments.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1TransactionsPaymentsAccountsAccountKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.transactions.payments.accounts>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1TransactionsPaymentsAccountsAccountKeyQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostV1UsageMutationKey() {
  return ['v1', '/v1/usage', 'POST'] as const
}

export function getPostV1UsageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.usage.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.usage.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.usage.post>[0]
      options?: Parameters<typeof client.v1.usage.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1UsageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.usage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostV1Usage<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.usage.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.usage.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.usage.post>[0]
          options?: Parameters<typeof client.v1.usage.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1UsageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1UsageAccountsAccountKeyQueryKey(
  params: Parameters<typeof client.v1.usage.accounts>[0],
  options?: Parameters<ReturnType<typeof client.v1.usage.accounts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/usage/accounts/{account-key}', params, keyArgs] as const
}

export function getV1UsageAccountsAccountKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.usage.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.usage.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.usage.accounts>[0],
  options?: Parameters<ReturnType<typeof client.v1.usage.accounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.usage.accounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1UsageAccountsAccountKeyQueryKey>
  >({
    queryKey: getV1UsageAccountsAccountKeyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.usage
        .accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1UsageAccountsAccountKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.usage.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.usage.accounts>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.usage.accounts>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.usage.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UsageAccountsAccountKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.usage.accounts>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1UsageAccountsAccountKeyQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutV1UsersUsernameAcceptAccessMutationKey() {
  return ['v1', '/v1/users/{username}/accept-access', 'PUT'] as const
}

export function getPutV1UsersUsernameAcceptAccessMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['accept-access']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.users>['accept-access']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.users>['accept-access']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.users>['accept-access']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1UsersUsernameAcceptAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.users(params)['accept-access'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1UsersUsernameAcceptAccess<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['accept-access']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.users>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.users>['accept-access']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.users>['accept-access']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.users>['accept-access']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1UsersUsernameAcceptAccessMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1UsersUsernameAccessibleEntitiesQueryKey(
  params: Parameters<typeof client.v1.users>[0],
) {
  return ['v1', '/v1/users/{username}/accessible-entities', params] as const
}

export function getV1UsersUsernameAccessibleEntitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['accessible-entities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['accessible-entities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: Parameters<ReturnType<typeof client.v1.users>['accessible-entities']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.users>['accessible-entities']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1UsersUsernameAccessibleEntitiesQueryKey>
  >({
    queryKey: getV1UsersUsernameAccessibleEntitiesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .users(params)
        ['accessible-entities'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1UsersUsernameAccessibleEntities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['accessible-entities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['accessible-entities']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.users>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.users>['accessible-entities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UsersUsernameAccessibleEntitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.users>['accessible-entities']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1UsersUsernameAccessibleEntitiesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPutV1UsersUsernameDenyAccessMutationKey() {
  return ['v1', '/v1/users/{username}/deny-access', 'PUT'] as const
}

export function getPutV1UsersUsernameDenyAccessMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['deny-access']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.users>['deny-access']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.users>['deny-access']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.users>['deny-access']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1UsersUsernameDenyAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.users(params)['deny-access'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1UsersUsernameDenyAccess<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['deny-access']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.users>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.users>['deny-access']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.users>['deny-access']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.users>['deny-access']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1UsersUsernameDenyAccessMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPutV1UsersUsernameRequestAccessMutationKey() {
  return ['v1', '/v1/users/{username}/request-access', 'PUT'] as const
}

export function getPutV1UsersUsernameRequestAccessMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['request-access']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.users>['request-access']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.users>['request-access']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.users>['request-access']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1UsersUsernameRequestAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.users(params)['request-access'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutV1UsersUsernameRequestAccess<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['request-access']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.users>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.users>['request-access']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.users>['request-access']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.users>['request-access']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutV1UsersUsernameRequestAccessMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getWorkflowsQueryKey(options: Parameters<typeof client.workflows.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workflows', '/workflows', keyArgs] as const
}

export function getWorkflowsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.workflows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workflows.get>>['error'], null>,
>(options: Parameters<typeof client.workflows.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.workflows.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWorkflowsQueryKey>
  >({
    queryKey: getWorkflowsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.workflows.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectWorkflows<
  TData = Extract<Awaited<ReturnType<typeof client.workflows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workflows.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.workflows.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWorkflowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.workflows.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getWorkflowsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostWorkflowsImportMutationKey() {
  return ['workflows', '/workflows/import', 'POST'] as const
}

export function getPostWorkflowsImportMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.workflows.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.workflows.import.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.workflows.import.post>[0]
      options?: Parameters<typeof client.workflows.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkflowsImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workflows.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostWorkflowsImport<
  TError = Exclude<Awaited<ReturnType<typeof client.workflows.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.workflows.import.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.workflows.import.post>[0]
          options?: Parameters<typeof client.workflows.import.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWorkflowsImportMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getWorkflowsMetricsJsonQueryKey(
  options: Parameters<(typeof client.workflows)['metrics.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workflows', '/workflows/metrics.json', keyArgs] as const
}

export function getWorkflowsMetricsJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.workflows)['metrics.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.workflows)['metrics.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.workflows)['metrics.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.workflows)['metrics.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkflowsMetricsJsonQueryKey>
  >({
    queryKey: getWorkflowsMetricsJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.workflows['metrics.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectWorkflowsMetricsJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.workflows)['metrics.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.workflows)['metrics.json']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.workflows)['metrics.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkflowsMetricsJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.workflows)['metrics.json']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getWorkflowsMetricsJsonQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getWorkflowsTasksQueryKey(
  options: Parameters<typeof client.workflows.tasks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workflows', '/workflows/tasks', keyArgs] as const
}

export function getWorkflowsTasksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.workflows.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workflows.tasks.get>>['error'], null>,
>(options: Parameters<typeof client.workflows.tasks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.workflows.tasks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWorkflowsTasksQueryKey>
  >({
    queryKey: getWorkflowsTasksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.workflows.tasks.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectWorkflowsTasks<
  TData = Extract<Awaited<ReturnType<typeof client.workflows.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.workflows.tasks.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.workflows.tasks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getWorkflowsTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.workflows.tasks.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getWorkflowsTasksQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPutWorkflowsTasksBatchUpdateMutationKey() {
  return ['workflows', '/workflows/tasks/batch_update', 'PUT'] as const
}

export function getPutWorkflowsTasksBatchUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.workflows.tasks.batch_update.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.workflows.tasks.batch_update.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.workflows.tasks.batch_update.put>[0]
      options: Parameters<typeof client.workflows.tasks.batch_update.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutWorkflowsTasksBatchUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workflows.tasks.batch_update.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPutWorkflowsTasksBatchUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.workflows.tasks.batch_update.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.workflows.tasks.batch_update.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.workflows.tasks.batch_update.put>[0]
          options: Parameters<typeof client.workflows.tasks.batch_update.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutWorkflowsTasksBatchUpdateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getWorkflowsTasksTaskIdQueryKey(
  params: Parameters<typeof client.workflows.tasks>[0],
) {
  return ['workflows', '/workflows/tasks/{task_id}', params] as const
}

export function getWorkflowsTasksTaskIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workflows.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows.tasks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workflows.tasks>[0],
  options: Parameters<ReturnType<typeof client.workflows.tasks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workflows.tasks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkflowsTasksTaskIdQueryKey>
  >({
    queryKey: getWorkflowsTasksTaskIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.workflows
        .tasks(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWorkflowsTasksTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workflows.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows.tasks>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.workflows.tasks>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workflows.tasks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkflowsTasksTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.workflows.tasks>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getWorkflowsTasksTaskIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostWorkflowsTasksTaskIdRerunMutationKey() {
  return ['workflows', '/workflows/tasks/{task_id}/rerun', 'POST'] as const
}

export function getPostWorkflowsTasksTaskIdRerunMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows.tasks>['rerun']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.workflows.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workflows.tasks>['rerun']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.workflows.tasks>['rerun']['post']>[0]
      options: Parameters<ReturnType<typeof client.workflows.tasks>['rerun']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkflowsTasksTaskIdRerunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workflows.tasks(params).rerun.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostWorkflowsTasksTaskIdRerun<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows.tasks>['rerun']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workflows.tasks>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workflows.tasks>['rerun']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.workflows.tasks>['rerun']['post']>[0]
          options: Parameters<ReturnType<typeof client.workflows.tasks>['rerun']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWorkflowsTasksTaskIdRerunMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getWorkflowsWorkflowIdQueryKey(params: Parameters<typeof client.workflows>[0]) {
  return ['workflows', '/workflows/{workflow_id}', params] as const
}

export function getWorkflowsWorkflowIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workflows>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.workflows>[0],
  options: Parameters<ReturnType<typeof client.workflows>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workflows>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkflowsWorkflowIdQueryKey>
  >({
    queryKey: getWorkflowsWorkflowIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workflows(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWorkflowsWorkflowId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workflows>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.workflows>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workflows>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkflowsWorkflowIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.workflows>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getWorkflowsWorkflowIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getDeleteWorkflowsWorkflowIdMutationKey() {
  return ['workflows', '/workflows/{workflow_id}', 'DELETE'] as const
}

export function getDeleteWorkflowsWorkflowIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.workflows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workflows>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.workflows>['delete']>[0]
      options: Parameters<ReturnType<typeof client.workflows>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteWorkflowsWorkflowIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workflows(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteWorkflowsWorkflowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workflows>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workflows>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.workflows>['delete']>[0]
          options: Parameters<ReturnType<typeof client.workflows>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteWorkflowsWorkflowIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPatchWorkflowsWorkflowIdMutationKey() {
  return ['workflows', '/workflows/{workflow_id}', 'PATCH'] as const
}

export function getPatchWorkflowsWorkflowIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.workflows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workflows>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.workflows>['patch']>[0]
      options: Parameters<ReturnType<typeof client.workflows>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchWorkflowsWorkflowIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workflows(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPatchWorkflowsWorkflowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workflows>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workflows>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.workflows>['patch']>[0]
          options: Parameters<ReturnType<typeof client.workflows>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchWorkflowsWorkflowIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getWorkflowsWorkflowIdExportQueryKey(
  params: Parameters<typeof client.workflows>[0],
) {
  return ['workflows', '/workflows/{workflow_id}/export', params] as const
}

export function getWorkflowsWorkflowIdExportQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['export']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['export']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workflows>[0],
  options?: Parameters<ReturnType<typeof client.workflows>['export']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workflows>['export']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getWorkflowsWorkflowIdExportQueryKey>
  >({
    queryKey: getWorkflowsWorkflowIdExportQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .workflows(params)
        .export.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectWorkflowsWorkflowIdExport<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['export']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['export']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.workflows>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workflows>['export']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getWorkflowsWorkflowIdExportQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.workflows>['export']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getWorkflowsWorkflowIdExportQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getPostWorkflowsWorkflowIdRunMutationKey() {
  return ['workflows', '/workflows/{workflow_id}/run', 'POST'] as const
}

export function getPostWorkflowsWorkflowIdRunMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['run']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.workflows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.workflows>['run']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.workflows>['run']['post']>[0]
      options: Parameters<ReturnType<typeof client.workflows>['run']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkflowsWorkflowIdRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workflows(params).run.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostWorkflowsWorkflowIdRun<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['run']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.workflows>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.workflows>['run']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.workflows>['run']['post']>[0]
          options: Parameters<ReturnType<typeof client.workflows>['run']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostWorkflowsWorkflowIdRunMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
