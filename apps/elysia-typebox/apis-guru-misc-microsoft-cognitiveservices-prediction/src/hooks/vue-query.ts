import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['classify']['iterations']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .classify.iterations(toValue(params2))
        .image.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectIdClassifyIterationsPublishedNameImage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['classify']['iterations']>['image']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['classify']['iterations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectIdClassifyIterationsPublishedNameImageMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['classify']['iterations']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .classify.iterations(toValue(params2))
        .image.nostore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectIdClassifyIterationsPublishedNameImageNostore<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['classify']['iterations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostProjectIdClassifyIterationsPublishedNameImageNostoreMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['classify']['iterations']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .classify.iterations(toValue(params2))
        .url.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectIdClassifyIterationsPublishedNameUrl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['classify']['iterations']>['url']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['classify']['iterations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectIdClassifyIterationsPublishedNameUrlMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['classify']['iterations']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .classify.iterations(toValue(params2))
        .url.nostore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectIdClassifyIterationsPublishedNameUrlNostore<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['classify']['iterations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectIdClassifyIterationsPublishedNameUrlNostoreMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['detect']['iterations']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .detect.iterations(toValue(params2))
        .image.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectIdDetectIterationsPublishedNameImage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['detect']['iterations']>['image']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['detect']['iterations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectIdDetectIterationsPublishedNameImageMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['detect']['iterations']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .detect.iterations(toValue(params2))
        .image.nostore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectIdDetectIterationsPublishedNameImageNostore<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['detect']['iterations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectIdDetectIterationsPublishedNameImageNostoreMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['detect']['iterations']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .detect.iterations(toValue(params2))
        .url.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectIdDetectIterationsPublishedNameUrl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>['detect']['iterations']>['url']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['detect']['iterations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectIdDetectIterationsPublishedNameUrlMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['detect']['iterations']>[0]>,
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
      const { data, error } = await client(toValue(params))
        .detect.iterations(toValue(params2))
        .url.nostore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostProjectIdDetectIterationsPublishedNameUrlNostore<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>['detect']['iterations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostProjectIdDetectIterationsPublishedNameUrlNostoreMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
