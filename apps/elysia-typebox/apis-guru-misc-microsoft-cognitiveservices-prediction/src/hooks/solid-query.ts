import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getProjectIdKey() {
  return ['{projectId}'] as const
}

export function getPostProjectIdClassifyIterationsPublishedNameImageMutationKey() {
  return ['{projectId}', '/{projectId}/classify/iterations/{publishedName}/image', 'POST'] as const
}

export function getPostProjectIdClassifyIterationsPublishedNameImageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['classify']['iterations']>['image']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['classify']['iterations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['classify']['iterations']>['image']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['classify']['iterations']>['image']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['classify']['iterations']>['image']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectIdClassifyIterationsPublishedNameImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .classify.iterations(params2)
        .image.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProjectIdClassifyIterationsPublishedNameImage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['classify']['iterations']>['image']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['classify']['iterations']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['classify']['iterations']>['image']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['classify']['iterations']>['image']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['classify']['iterations']>['image']['post']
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
    const mutationDefaults = getPostProjectIdClassifyIterationsPublishedNameImageMutationOptions<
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

export function getPostProjectIdClassifyIterationsPublishedNameImageNostoreMutationKey() {
  return [
    '{projectId}',
    '/{projectId}/classify/iterations/{publishedName}/image/nostore',
    'POST',
  ] as const
}

export function getPostProjectIdClassifyIterationsPublishedNameImageNostoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['classify']['iterations']>['image']['nostore']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['classify']['iterations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client>['classify']['iterations']
          >['image']['nostore']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['classify']['iterations']>['image']['nostore']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['classify']['iterations']>['image']['nostore']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectIdClassifyIterationsPublishedNameImageNostoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .classify.iterations(params2)
        .image.nostore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProjectIdClassifyIterationsPublishedNameImageNostore<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['classify']['iterations']>['image']['nostore']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['classify']['iterations']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['classify']['iterations']
                >['image']['nostore']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client>['classify']['iterations']
              >['image']['nostore']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client>['classify']['iterations']
              >['image']['nostore']['post']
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
      getPostProjectIdClassifyIterationsPublishedNameImageNostoreMutationOptions<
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

export function getPostProjectIdClassifyIterationsPublishedNameUrlMutationKey() {
  return ['{projectId}', '/{projectId}/classify/iterations/{publishedName}/url', 'POST'] as const
}

export function getPostProjectIdClassifyIterationsPublishedNameUrlMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['classify']['iterations']>['url']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['classify']['iterations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['classify']['iterations']>['url']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['classify']['iterations']>['url']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['classify']['iterations']>['url']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectIdClassifyIterationsPublishedNameUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .classify.iterations(params2)
        .url.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProjectIdClassifyIterationsPublishedNameUrl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['classify']['iterations']>['url']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['classify']['iterations']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['classify']['iterations']>['url']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['classify']['iterations']>['url']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['classify']['iterations']>['url']['post']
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
    const mutationDefaults = getPostProjectIdClassifyIterationsPublishedNameUrlMutationOptions<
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

export function getPostProjectIdClassifyIterationsPublishedNameUrlNostoreMutationKey() {
  return [
    '{projectId}',
    '/{projectId}/classify/iterations/{publishedName}/url/nostore',
    'POST',
  ] as const
}

export function getPostProjectIdClassifyIterationsPublishedNameUrlNostoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['classify']['iterations']>['url']['nostore']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['classify']['iterations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['classify']['iterations']>['url']['nostore']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['classify']['iterations']>['url']['nostore']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['classify']['iterations']>['url']['nostore']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectIdClassifyIterationsPublishedNameUrlNostoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .classify.iterations(params2)
        .url.nostore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProjectIdClassifyIterationsPublishedNameUrlNostore<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['classify']['iterations']>['url']['nostore']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['classify']['iterations']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['classify']['iterations']
                >['url']['nostore']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client>['classify']['iterations']
              >['url']['nostore']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client>['classify']['iterations']
              >['url']['nostore']['post']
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
      getPostProjectIdClassifyIterationsPublishedNameUrlNostoreMutationOptions<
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

export function getPostProjectIdDetectIterationsPublishedNameImageMutationKey() {
  return ['{projectId}', '/{projectId}/detect/iterations/{publishedName}/image', 'POST'] as const
}

export function getPostProjectIdDetectIterationsPublishedNameImageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['detect']['iterations']>['image']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['detect']['iterations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['detect']['iterations']>['image']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['detect']['iterations']>['image']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['detect']['iterations']>['image']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectIdDetectIterationsPublishedNameImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .detect.iterations(params2)
        .image.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProjectIdDetectIterationsPublishedNameImage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['detect']['iterations']>['image']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['detect']['iterations']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['detect']['iterations']>['image']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['detect']['iterations']>['image']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['detect']['iterations']>['image']['post']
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
    const mutationDefaults = getPostProjectIdDetectIterationsPublishedNameImageMutationOptions<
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

export function getPostProjectIdDetectIterationsPublishedNameImageNostoreMutationKey() {
  return [
    '{projectId}',
    '/{projectId}/detect/iterations/{publishedName}/image/nostore',
    'POST',
  ] as const
}

export function getPostProjectIdDetectIterationsPublishedNameImageNostoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['detect']['iterations']>['image']['nostore']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['detect']['iterations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['detect']['iterations']>['image']['nostore']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['detect']['iterations']>['image']['nostore']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['detect']['iterations']>['image']['nostore']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectIdDetectIterationsPublishedNameImageNostoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .detect.iterations(params2)
        .image.nostore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProjectIdDetectIterationsPublishedNameImageNostore<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['detect']['iterations']>['image']['nostore']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['detect']['iterations']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['detect']['iterations']
                >['image']['nostore']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client>['detect']['iterations']
              >['image']['nostore']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client>['detect']['iterations']
              >['image']['nostore']['post']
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
      getPostProjectIdDetectIterationsPublishedNameImageNostoreMutationOptions<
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

export function getPostProjectIdDetectIterationsPublishedNameUrlMutationKey() {
  return ['{projectId}', '/{projectId}/detect/iterations/{publishedName}/url', 'POST'] as const
}

export function getPostProjectIdDetectIterationsPublishedNameUrlMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['detect']['iterations']>['url']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['detect']['iterations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client>['detect']['iterations']>['url']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['detect']['iterations']>['url']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['detect']['iterations']>['url']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectIdDetectIterationsPublishedNameUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .detect.iterations(params2)
        .url.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProjectIdDetectIterationsPublishedNameUrl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['detect']['iterations']>['url']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['detect']['iterations']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client>['detect']['iterations']>['url']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client>['detect']['iterations']>['url']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['detect']['iterations']>['url']['post']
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
    const mutationDefaults = getPostProjectIdDetectIterationsPublishedNameUrlMutationOptions<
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

export function getPostProjectIdDetectIterationsPublishedNameUrlNostoreMutationKey() {
  return [
    '{projectId}',
    '/{projectId}/detect/iterations/{publishedName}/url/nostore',
    'POST',
  ] as const
}

export function getPostProjectIdDetectIterationsPublishedNameUrlNostoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['detect']['iterations']>['url']['nostore']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['detect']['iterations']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client>['detect']['iterations']>['url']['nostore']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client>['detect']['iterations']>['url']['nostore']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client>['detect']['iterations']>['url']['nostore']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostProjectIdDetectIterationsPublishedNameUrlNostoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)
        .detect.iterations(params2)
        .url.nostore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostProjectIdDetectIterationsPublishedNameUrlNostore<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client>['detect']['iterations']>['url']['nostore']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['detect']['iterations']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client>['detect']['iterations']
                >['url']['nostore']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client>['detect']['iterations']
              >['url']['nostore']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client>['detect']['iterations']
              >['url']['nostore']['post']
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
    const mutationDefaults = getPostProjectIdDetectIterationsPublishedNameUrlNostoreMutationOptions<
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
