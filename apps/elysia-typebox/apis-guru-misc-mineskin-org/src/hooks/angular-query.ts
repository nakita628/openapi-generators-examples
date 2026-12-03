import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getGenerateKey() {
  return ['generate'] as const
}

export function getGetKey() {
  return ['get'] as const
}

export function getValidateKey() {
  return ['validate'] as const
}

export function getPostGenerateUploadMutationKey() {
  return ['generate', '/generate/upload', 'POST'] as const
}

export function getPostGenerateUploadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.generate.upload.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.generate.upload.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.generate.upload.post>[0]
      options: Parameters<typeof client.generate.upload.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGenerateUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.generate.upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostGenerateUpload<
  TError = Exclude<Awaited<ReturnType<typeof client.generate.upload.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.generate.upload.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.generate.upload.post>[0]
          options: Parameters<typeof client.generate.upload.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGenerateUploadMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostGenerateUrlMutationKey() {
  return ['generate', '/generate/url', 'POST'] as const
}

export function getPostGenerateUrlMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.generate.url.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.generate.url.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.generate.url.post>[0]
      options: Parameters<typeof client.generate.url.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGenerateUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.generate.url.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostGenerateUrl<
  TError = Exclude<Awaited<ReturnType<typeof client.generate.url.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.generate.url.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.generate.url.post>[0]
          options: Parameters<typeof client.generate.url.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGenerateUrlMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getPostGenerateUserMutationKey() {
  return ['generate', '/generate/user', 'POST'] as const
}

export function getPostGenerateUserMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.generate.user.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.generate.user.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.generate.user.post>[0]
      options: Parameters<typeof client.generate.user.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGenerateUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.generate.user.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostGenerateUser<
  TError = Exclude<Awaited<ReturnType<typeof client.generate.user.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.generate.user.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.generate.user.post>[0]
          options: Parameters<typeof client.generate.user.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGenerateUserMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getGetDelayQueryKey() {
  return ['get', '/get/delay'] as const
}

export function getGetDelayQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.get.delay.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get.delay.get>>['error'], null>,
>(options: Parameters<typeof client.get.delay.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.get.delay.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetDelayQueryKey>
  >({
    queryKey: getGetDelayQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get.delay.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectGetDelay<
  TData = Extract<Awaited<ReturnType<typeof client.get.delay.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get.delay.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get.delay.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetDelayQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.get.delay.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGetDelayQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getGetIdIdQueryKey(params: Parameters<typeof client.get.id>[0]) {
  return ['get', '/get/id/{id}', params] as const
}

export function getGetIdIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.get.id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.get.id>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.get.id>[0],
  options: Parameters<ReturnType<typeof client.get.id>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.get.id>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetIdIdQueryKey>
  >({
    queryKey: getGetIdIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get
        .id(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectGetIdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.get.id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.get.id>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.get.id>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.get.id>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetIdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.get.id>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGetIdIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getGetListPageQueryKey(params: Parameters<typeof client.get.list>[0]) {
  return ['get', '/get/list/{page}', params] as const
}

export function getGetListPageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.get.list>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.get.list>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.get.list>[0],
  options: Parameters<ReturnType<typeof client.get.list>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.get.list>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGetListPageQueryKey>
  >({
    queryKey: getGetListPageQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get
        .list(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectGetListPage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.get.list>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.get.list>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.get.list>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.get.list>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetListPageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.get.list>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGetListPageQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getGetUuidUuidQueryKey(params: Parameters<typeof client.get.uuid>[0]) {
  return ['get', '/get/uuid/{uuid}', params] as const
}

export function getGetUuidUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.get.uuid>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.get.uuid>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.get.uuid>[0],
  options: Parameters<ReturnType<typeof client.get.uuid>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.get.uuid>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getGetUuidUuidQueryKey>
  >({
    queryKey: getGetUuidUuidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get
        .uuid(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectGetUuidUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.get.uuid>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.get.uuid>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.get.uuid>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.get.uuid>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetUuidUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.get.uuid>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGetUuidUuidQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getValidateNameNameQueryKey(params: Parameters<typeof client.validate.name>[0]) {
  return ['validate', '/validate/name/{name}', params] as const
}

export function getValidateNameNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.validate.name>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.validate.name>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.validate.name>[0],
  options: Parameters<ReturnType<typeof client.validate.name>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.validate.name>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getValidateNameNameQueryKey>
  >({
    queryKey: getValidateNameNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.validate
        .name(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectValidateNameName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.validate.name>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.validate.name>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.validate.name>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.validate.name>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getValidateNameNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.validate.name>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getValidateNameNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getValidateUuidUuidQueryKey(params: Parameters<typeof client.validate.uuid>[0]) {
  return ['validate', '/validate/uuid/{uuid}', params] as const
}

export function getValidateUuidUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.validate.uuid>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.validate.uuid>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.validate.uuid>[0],
  options: Parameters<ReturnType<typeof client.validate.uuid>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.validate.uuid>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getValidateUuidUuidQueryKey>
  >({
    queryKey: getValidateUuidUuidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.validate
        .uuid(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectValidateUuidUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.validate.uuid>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.validate.uuid>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.validate.uuid>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.validate.uuid>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getValidateUuidUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.validate.uuid>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getValidateUuidUuidQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}
