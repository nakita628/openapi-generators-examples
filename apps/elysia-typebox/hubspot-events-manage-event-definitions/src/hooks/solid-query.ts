import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getEventsKey() {
  return ['events'] as const
}

export function getEvents202609EventDefinitionsQueryKey(
  options?: Parameters<(typeof client.events)['2026-09']['event-definitions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/2026-09/event-definitions', keyArgs] as const
}

export function getEvents202609EventDefinitionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.events)['2026-09']['event-definitions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.events)['2026-09']['event-definitions']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.events)['2026-09']['event-definitions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.events)['2026-09']['event-definitions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEvents202609EventDefinitionsQueryKey>
  >({
    queryKey: getEvents202609EventDefinitionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events['2026-09']['event-definitions'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEvents202609EventDefinitions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.events)['2026-09']['event-definitions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.events)['2026-09']['event-definitions']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.events)['2026-09']['event-definitions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEvents202609EventDefinitionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.events)['2026-09']['event-definitions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEvents202609EventDefinitionsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostEvents202609EventDefinitionsMutationKey() {
  return ['events', '/events/2026-09/event-definitions', 'POST'] as const
}

export function getPostEvents202609EventDefinitionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.events)['2026-09']['event-definitions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.events)['2026-09']['event-definitions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.events)['2026-09']['event-definitions']['post']>[0]
      options?: Parameters<(typeof client.events)['2026-09']['event-definitions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEvents202609EventDefinitionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events['2026-09']['event-definitions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostEvents202609EventDefinitions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.events)['2026-09']['event-definitions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.events)['2026-09']['event-definitions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.events)['2026-09']['event-definitions']['post']>[0]
            options?: Parameters<(typeof client.events)['2026-09']['event-definitions']['post']>[1]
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
    const mutationDefaults = getPostEvents202609EventDefinitionsMutationOptions<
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

export function getEvents202609EventDefinitionsEventNameQueryKey(
  params: Parameters<(typeof client.events)['2026-09']['event-definitions']>[0],
) {
  return ['events', '/events/2026-09/event-definitions/{eventName}', params] as const
}

export function getEvents202609EventDefinitionsEventNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.events)['2026-09']['event-definitions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.events)['2026-09']['event-definitions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.events)['2026-09']['event-definitions']>[0],
  options?: Parameters<
    ReturnType<(typeof client.events)['2026-09']['event-definitions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.events)['2026-09']['event-definitions']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEvents202609EventDefinitionsEventNameQueryKey>
  >({
    queryKey: getEvents202609EventDefinitionsEventNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events['2026-09']
        ['event-definitions'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createEvents202609EventDefinitionsEventName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.events)['2026-09']['event-definitions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.events)['2026-09']['event-definitions']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.events)['2026-09']['event-definitions']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.events)['2026-09']['event-definitions']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEvents202609EventDefinitionsEventNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.events)['2026-09']['event-definitions']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getEvents202609EventDefinitionsEventNameQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteEvents202609EventDefinitionsEventNameMutationKey() {
  return ['events', '/events/2026-09/event-definitions/{eventName}', 'DELETE'] as const
}

export function getDeleteEvents202609EventDefinitionsEventNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.events)['2026-09']['event-definitions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.events)['2026-09']['event-definitions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.events)['2026-09']['event-definitions']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.events)['2026-09']['event-definitions']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.events)['2026-09']['event-definitions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEvents202609EventDefinitionsEventNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events['2026-09']
        ['event-definitions'](params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteEvents202609EventDefinitionsEventName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.events)['2026-09']['event-definitions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.events)['2026-09']['event-definitions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.events)['2026-09']['event-definitions']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.events)['2026-09']['event-definitions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.events)['2026-09']['event-definitions']>['delete']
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
    const mutationDefaults = getDeleteEvents202609EventDefinitionsEventNameMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchEvents202609EventDefinitionsEventNameMutationKey() {
  return ['events', '/events/2026-09/event-definitions/{eventName}', 'PATCH'] as const
}

export function getPatchEvents202609EventDefinitionsEventNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.events)['2026-09']['event-definitions']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.events)['2026-09']['event-definitions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.events)['2026-09']['event-definitions']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.events)['2026-09']['event-definitions']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.events)['2026-09']['event-definitions']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchEvents202609EventDefinitionsEventNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events['2026-09']
        ['event-definitions'](params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchEvents202609EventDefinitionsEventName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.events)['2026-09']['event-definitions']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.events)['2026-09']['event-definitions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.events)['2026-09']['event-definitions']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.events)['2026-09']['event-definitions']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.events)['2026-09']['event-definitions']>['patch']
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
    const mutationDefaults = getPatchEvents202609EventDefinitionsEventNameMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostEvents202609EventDefinitionsEventNamePropertyMutationKey() {
  return ['events', '/events/2026-09/event-definitions/{eventName}/property', 'POST'] as const
}

export function getPostEvents202609EventDefinitionsEventNamePropertyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.events)['2026-09']['event-definitions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEvents202609EventDefinitionsEventNamePropertyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events['2026-09']
        ['event-definitions'](params)
        .property.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEvents202609EventDefinitionsEventNameProperty<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.events)['2026-09']['event-definitions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.events)['2026-09']['event-definitions']
                >['property']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']['post']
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
    const mutationDefaults = getPostEvents202609EventDefinitionsEventNamePropertyMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteEvents202609EventDefinitionsEventNamePropertyPropertyNameMutationKey() {
  return [
    'events',
    '/events/2026-09/event-definitions/{eventName}/property/{propertyName}',
    'DELETE',
  ] as const
}

export function getDeleteEvents202609EventDefinitionsEventNamePropertyPropertyNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.events)['2026-09']['event-definitions']>[0],
  params2: Parameters<
    ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEvents202609EventDefinitionsEventNamePropertyPropertyNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events['2026-09']
        ['event-definitions'](params)
        .property(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteEvents202609EventDefinitionsEventNamePropertyPropertyName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.events)['2026-09']['event-definitions']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
              >['delete']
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
    const mutationDefaults =
      getDeleteEvents202609EventDefinitionsEventNamePropertyPropertyNameMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchEvents202609EventDefinitionsEventNamePropertyPropertyNameMutationKey() {
  return [
    'events',
    '/events/2026-09/event-definitions/{eventName}/property/{propertyName}',
    'PATCH',
  ] as const
}

export function getPatchEvents202609EventDefinitionsEventNamePropertyPropertyNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.events)['2026-09']['event-definitions']>[0],
  params2: Parameters<
    ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchEvents202609EventDefinitionsEventNamePropertyPropertyNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events['2026-09']
        ['event-definitions'](params)
        .property(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchEvents202609EventDefinitionsEventNamePropertyPropertyName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.events)['2026-09']['event-definitions']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
              >['patch']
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
    const mutationDefaults =
      getPatchEvents202609EventDefinitionsEventNamePropertyPropertyNameMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostEvents202609SendBatchMutationKey() {
  return ['events', '/events/2026-09/send/batch', 'POST'] as const
}

export function getPostEvents202609SendBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.events)['2026-09']['send']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.events)['2026-09']['send']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.events)['2026-09']['send']['batch']['post']>[0]
      options?: Parameters<(typeof client.events)['2026-09']['send']['batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEvents202609SendBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events['2026-09'].send.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEvents202609SendBatch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.events)['2026-09']['send']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.events)['2026-09']['send']['batch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.events)['2026-09']['send']['batch']['post']>[0]
            options?: Parameters<(typeof client.events)['2026-09']['send']['batch']['post']>[1]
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
    const mutationDefaults = getPostEvents202609SendBatchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
