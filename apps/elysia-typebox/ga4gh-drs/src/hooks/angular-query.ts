import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getObjectsKey() {
  return ['objects'] as const
}

export function getServiceInfoKey() {
  return ['service-info'] as const
}

export function getServiceInfoQueryKey() {
  return ['service-info', '/service-info'] as const
}

export function getServiceInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['service-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['service-info']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['service-info']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['service-info']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServiceInfoQueryKey>
  >({
    queryKey: getServiceInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['service-info'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectServiceInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['service-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['service-info']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['service-info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServiceInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['service-info']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getServiceInfoQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getObjectsObjectIdQueryKey(params: Parameters<typeof client.objects>[0]) {
  return ['objects', '/objects/{object_id}', params] as const
}

export function getObjectsObjectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.objects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.objects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.objects>[0],
  options?: Parameters<ReturnType<typeof client.objects>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.objects>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getObjectsObjectIdQueryKey>
  >({
    queryKey: getObjectsObjectIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .objects(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectObjectsObjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.objects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.objects>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.objects>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.objects>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getObjectsObjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.objects>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getObjectsObjectIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostObjectsObjectIdMutationKey() {
  return ['objects', '/objects/{object_id}', 'POST'] as const
}

export function getPostObjectsObjectIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.objects>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.objects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.objects>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.objects>['post']>[0]
      options?: Parameters<ReturnType<typeof client.objects>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostObjectsObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.objects(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostObjectsObjectId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.objects>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.objects>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.objects>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.objects>['post']>[0]
          options?: Parameters<ReturnType<typeof client.objects>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostObjectsObjectIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getOptionsObjectsObjectIdMutationKey() {
  return ['objects', '/objects/{object_id}', 'OPTIONS'] as const
}

export function getOptionsObjectsObjectIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects>['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.objects>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.objects>['options']>>,
      { error: null }
    >['data'],
    TError,
    { options?: Parameters<ReturnType<typeof client.objects>['options']>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsObjectsObjectIdMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.objects(params).options(options)
      if (error) throw error
      return data
    },
  })
}

export function injectOptionsObjectsObjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects>['options']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.objects>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.objects>['options']>>,
          { error: null }
        >['data'],
        TError,
        { options?: Parameters<ReturnType<typeof client.objects>['options']>[0] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getOptionsObjectsObjectIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostObjectsMutationKey() {
  return ['objects', '/objects', 'POST'] as const
}

export function getPostObjectsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.objects.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.objects.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.objects.post>[0]
      options?: Parameters<typeof client.objects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostObjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.objects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostObjects<
  TError = Exclude<Awaited<ReturnType<typeof client.objects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.objects.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.objects.post>[0]
          options?: Parameters<typeof client.objects.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostObjectsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getOptionsObjectsMutationKey() {
  return ['objects', '/objects', 'OPTIONS'] as const
}

export function getOptionsObjectsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.objects.options>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.objects.options>>, { error: null }>['data'],
    TError,
    { options?: Parameters<typeof client.objects.options>[0] },
    TOnMutateResult
  >({
    mutationKey: getOptionsObjectsMutationKey(),
    mutationFn: async ({ options }) => {
      const { data, error } = await client.objects.options(options)
      if (error) throw error
      return data
    },
  })
}

export function injectOptionsObjects<
  TError = Exclude<Awaited<ReturnType<typeof client.objects.options>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.objects.options>>, { error: null }>['data'],
        TError,
        { options?: Parameters<typeof client.objects.options>[0] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getOptionsObjectsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getObjectsObjectIdAccessAccessIdQueryKey(
  params: Parameters<typeof client.objects>[0],
  params2: Parameters<ReturnType<typeof client.objects>['access']>[0],
) {
  return ['objects', '/objects/{object_id}/access/{access_id}', params, params2] as const
}

export function getObjectsObjectIdAccessAccessIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects>['access']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects>['access']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.objects>[0],
  params2: Parameters<ReturnType<typeof client.objects>['access']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.objects>['access']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects>['access']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getObjectsObjectIdAccessAccessIdQueryKey>
  >({
    queryKey: getObjectsObjectIdAccessAccessIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .objects(params)
        .access(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectObjectsObjectIdAccessAccessId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects>['access']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects>['access']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.objects>[0],
  params2: () => Parameters<ReturnType<typeof client.objects>['access']>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects>['access']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getObjectsObjectIdAccessAccessIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.objects>['access']>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getObjectsObjectIdAccessAccessIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostObjectsObjectIdAccessAccessIdMutationKey() {
  return ['objects', '/objects/{object_id}/access/{access_id}', 'POST'] as const
}

export function getPostObjectsObjectIdAccessAccessIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects>['access']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.objects>[0],
  params2: Parameters<ReturnType<typeof client.objects>['access']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects>['access']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.objects>['access']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.objects>['access']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostObjectsObjectIdAccessAccessIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.objects(params).access(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostObjectsObjectIdAccessAccessId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects>['access']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.objects>[0],
  params2: () => Parameters<ReturnType<typeof client.objects>['access']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects>['access']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.objects>['access']>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.objects>['access']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostObjectsObjectIdAccessAccessIdMutationOptions<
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

export function getPostObjectsAccessMutationKey() {
  return ['objects', '/objects/access', 'POST'] as const
}

export function getPostObjectsAccessMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.objects.access.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.objects.access.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.objects.access.post>[0]
      options?: Parameters<typeof client.objects.access.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostObjectsAccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.objects.access.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostObjectsAccess<
  TError = Exclude<Awaited<ReturnType<typeof client.objects.access.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.objects.access.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.objects.access.post>[0]
          options?: Parameters<typeof client.objects.access.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostObjectsAccessMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
