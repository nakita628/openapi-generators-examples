import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1PhotoMutationKey() {
  return ['v1', '/v1/photo', 'POST'] as const
}

export function getPostV1PhotoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.photo.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.photo.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.photo.post>[0]
      options?: Parameters<typeof client.v1.photo.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PhotoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.photo.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1Photo<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.photo.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.photo.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.photo.post>[0]
            options?: Parameters<typeof client.v1.photo.post>[1]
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
    const mutationDefaults = getPostV1PhotoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutV1PhotoIdMutationKey() {
  return ['v1', '/v1/photo/{id}', 'PUT'] as const
}

export function getPutV1PhotoIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.photo>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.photo>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.photo>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.photo>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.photo>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PhotoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.photo(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutV1PhotoId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.photo>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.photo>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.photo>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.photo>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.photo>['put']>[1]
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
    const mutationDefaults = getPutV1PhotoIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1PhotoPhotoIdQueryKey(
  params: Parameters<typeof client.v1.photo>[0],
  options?: Parameters<ReturnType<typeof client.v1.photo>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/photo/{photoId}', params, keyArgs] as const
}

export function getV1PhotoPhotoIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.photo>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.photo>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.photo>[0],
  options?: Parameters<ReturnType<typeof client.v1.photo>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.photo>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PhotoPhotoIdQueryKey>
  >({
    queryKey: getV1PhotoPhotoIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .photo(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1PhotoPhotoId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.photo>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.photo>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v1.photo>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.photo>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1PhotoPhotoIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.photo>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1PhotoPhotoIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteV1PhotoPhotoIdMutationKey() {
  return ['v1', '/v1/photo/{photoId}', 'DELETE'] as const
}

export function getDeleteV1PhotoPhotoIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.photo>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.photo>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.photo>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.photo>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.photo>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1PhotoPhotoIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.photo(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV1PhotoPhotoId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.photo>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.photo>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.photo>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.photo>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.photo>['delete']>[1]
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
    const mutationDefaults = getDeleteV1PhotoPhotoIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1PhotoStartUploadMutationKey() {
  return ['v1', '/v1/photo:startUpload', 'POST'] as const
}

export function getPostV1PhotoStartUploadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['photo:startUpload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['photo:startUpload']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['photo:startUpload']['post']>[0]
      options?: Parameters<(typeof client.v1)['photo:startUpload']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PhotoStartUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['photo:startUpload'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1PhotoStartUpload<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['photo:startUpload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['photo:startUpload']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['photo:startUpload']['post']>[0]
            options?: Parameters<(typeof client.v1)['photo:startUpload']['post']>[1]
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
    const mutationDefaults = getPostV1PhotoStartUploadMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1PhotoSequenceMutationKey() {
  return ['v1', '/v1/photoSequence', 'POST'] as const
}

export function getPostV1PhotoSequenceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.photoSequence.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.photoSequence.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.photoSequence.post>[0]
      options?: Parameters<typeof client.v1.photoSequence.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PhotoSequenceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.photoSequence.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1PhotoSequence<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.photoSequence.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.photoSequence.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.photoSequence.post>[0]
            options?: Parameters<typeof client.v1.photoSequence.post>[1]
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
    const mutationDefaults = getPostV1PhotoSequenceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1PhotoSequenceSequenceIdQueryKey(
  params: Parameters<typeof client.v1.photoSequence>[0],
  options?: Parameters<ReturnType<typeof client.v1.photoSequence>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/photoSequence/{sequenceId}', params, keyArgs] as const
}

export function getV1PhotoSequenceSequenceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.photoSequence>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.photoSequence>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.photoSequence>[0],
  options?: Parameters<ReturnType<typeof client.v1.photoSequence>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.photoSequence>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PhotoSequenceSequenceIdQueryKey>
  >({
    queryKey: getV1PhotoSequenceSequenceIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .photoSequence(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1PhotoSequenceSequenceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.photoSequence>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.photoSequence>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.photoSequence>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.photoSequence>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1PhotoSequenceSequenceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.photoSequence>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1PhotoSequenceSequenceIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteV1PhotoSequenceSequenceIdMutationKey() {
  return ['v1', '/v1/photoSequence/{sequenceId}', 'DELETE'] as const
}

export function getDeleteV1PhotoSequenceSequenceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.photoSequence>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.photoSequence>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.photoSequence>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.photoSequence>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.photoSequence>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1PhotoSequenceSequenceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.photoSequence(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV1PhotoSequenceSequenceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.photoSequence>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.photoSequence>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.photoSequence>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.photoSequence>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.photoSequence>['delete']>[1]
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
    const mutationDefaults = getDeleteV1PhotoSequenceSequenceIdMutationOptions<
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

export function getPostV1PhotoSequenceStartUploadMutationKey() {
  return ['v1', '/v1/photoSequence:startUpload', 'POST'] as const
}

export function getPostV1PhotoSequenceStartUploadMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['photoSequence:startUpload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['photoSequence:startUpload']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['photoSequence:startUpload']['post']>[0]
      options?: Parameters<(typeof client.v1)['photoSequence:startUpload']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PhotoSequenceStartUploadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['photoSequence:startUpload'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1PhotoSequenceStartUpload<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['photoSequence:startUpload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['photoSequence:startUpload']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['photoSequence:startUpload']['post']>[0]
            options?: Parameters<(typeof client.v1)['photoSequence:startUpload']['post']>[1]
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
    const mutationDefaults = getPostV1PhotoSequenceStartUploadMutationOptions<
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

export function getV1PhotoSequencesQueryKey(
  options?: Parameters<typeof client.v1.photoSequences.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/photoSequences', keyArgs] as const
}

export function getV1PhotoSequencesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.photoSequences.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.photoSequences.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.photoSequences.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.photoSequences.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1PhotoSequencesQueryKey>
  >({
    queryKey: getV1PhotoSequencesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.photoSequences.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1PhotoSequences<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.photoSequences.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.photoSequences.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.photoSequences.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1PhotoSequencesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.photoSequences.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1PhotoSequencesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1PhotosQueryKey(options?: Parameters<typeof client.v1.photos.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/photos', keyArgs] as const
}

export function getV1PhotosQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.photos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.photos.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.photos.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.photos.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1PhotosQueryKey>
  >({
    queryKey: getV1PhotosQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.photos.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1Photos<
  TData = Extract<Awaited<ReturnType<typeof client.v1.photos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.photos.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v1.photos.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV1PhotosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.photos.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1PhotosQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostV1PhotosBatchDeleteMutationKey() {
  return ['v1', '/v1/photos:batchDelete', 'POST'] as const
}

export function getPostV1PhotosBatchDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['photos:batchDelete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['photos:batchDelete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['photos:batchDelete']['post']>[0]
      options?: Parameters<(typeof client.v1)['photos:batchDelete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PhotosBatchDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['photos:batchDelete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1PhotosBatchDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['photos:batchDelete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['photos:batchDelete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['photos:batchDelete']['post']>[0]
            options?: Parameters<(typeof client.v1)['photos:batchDelete']['post']>[1]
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
    const mutationDefaults = getPostV1PhotosBatchDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1PhotosBatchGetQueryKey(
  options?: Parameters<(typeof client.v1)['photos:batchGet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/photos:batchGet', keyArgs] as const
}

export function getV1PhotosBatchGetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['photos:batchGet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['photos:batchGet']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1)['photos:batchGet']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['photos:batchGet']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PhotosBatchGetQueryKey>
  >({
    queryKey: getV1PhotosBatchGetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['photos:batchGet'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1PhotosBatchGet<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['photos:batchGet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['photos:batchGet']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['photos:batchGet']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1PhotosBatchGetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['photos:batchGet']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1PhotosBatchGetQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostV1PhotosBatchUpdateMutationKey() {
  return ['v1', '/v1/photos:batchUpdate', 'POST'] as const
}

export function getPostV1PhotosBatchUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['photos:batchUpdate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['photos:batchUpdate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['photos:batchUpdate']['post']>[0]
      options?: Parameters<(typeof client.v1)['photos:batchUpdate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PhotosBatchUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['photos:batchUpdate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1PhotosBatchUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['photos:batchUpdate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['photos:batchUpdate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['photos:batchUpdate']['post']>[0]
            options?: Parameters<(typeof client.v1)['photos:batchUpdate']['post']>[1]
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
    const mutationDefaults = getPostV1PhotosBatchUpdateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
