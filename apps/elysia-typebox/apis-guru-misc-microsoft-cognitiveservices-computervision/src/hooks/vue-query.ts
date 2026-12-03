import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getAnalyzeKey() {
  return ['analyze'] as const
}

export function getAreaOfInterestKey() {
  return ['areaOfInterest'] as const
}

export function getDescribeKey() {
  return ['describe'] as const
}

export function getDetectKey() {
  return ['detect'] as const
}

export function getGenerateThumbnailKey() {
  return ['generateThumbnail'] as const
}

export function getModelsKey() {
  return ['models'] as const
}

export function getOcrKey() {
  return ['ocr'] as const
}

export function getTagKey() {
  return ['tag'] as const
}

export function getPostAnalyzeMutationKey() {
  return ['analyze', '/analyze', 'POST'] as const
}

export function getPostAnalyzeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.analyze.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.analyze.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.analyze.post>[0]
      options?: Parameters<typeof client.analyze.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnalyzeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.analyze.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnalyze<
  TError = Exclude<Awaited<ReturnType<typeof client.analyze.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.analyze.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.analyze.post>[0]
            options?: Parameters<typeof client.analyze.post>[1]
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
  const mutationDefaults = getPostAnalyzeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAreaOfInterestMutationKey() {
  return ['areaOfInterest', '/areaOfInterest', 'POST'] as const
}

export function getPostAreaOfInterestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.areaOfInterest.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.areaOfInterest.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.areaOfInterest.post>[0]
      options?: Parameters<typeof client.areaOfInterest.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAreaOfInterestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.areaOfInterest.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAreaOfInterest<
  TError = Exclude<Awaited<ReturnType<typeof client.areaOfInterest.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.areaOfInterest.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.areaOfInterest.post>[0]
            options?: Parameters<typeof client.areaOfInterest.post>[1]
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
  const mutationDefaults = getPostAreaOfInterestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDescribeMutationKey() {
  return ['describe', '/describe', 'POST'] as const
}

export function getPostDescribeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.describe.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.describe.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.describe.post>[0]
      options?: Parameters<typeof client.describe.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDescribeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.describe.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDescribe<
  TError = Exclude<Awaited<ReturnType<typeof client.describe.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.describe.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.describe.post>[0]
            options?: Parameters<typeof client.describe.post>[1]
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
  const mutationDefaults = getPostDescribeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDetectMutationKey() {
  return ['detect', '/detect', 'POST'] as const
}

export function getPostDetectMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.detect.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.detect.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.detect.post>[0]
      options?: Parameters<typeof client.detect.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.detect.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetect<
  TError = Exclude<Awaited<ReturnType<typeof client.detect.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.detect.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.detect.post>[0]
            options?: Parameters<typeof client.detect.post>[1]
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
  const mutationDefaults = getPostDetectMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostGenerateThumbnailMutationKey() {
  return ['generateThumbnail', '/generateThumbnail', 'POST'] as const
}

export function getPostGenerateThumbnailMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.generateThumbnail.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.generateThumbnail.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.generateThumbnail.post>[0]
      options: Parameters<typeof client.generateThumbnail.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGenerateThumbnailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.generateThumbnail.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGenerateThumbnail<
  TError = Exclude<Awaited<ReturnType<typeof client.generateThumbnail.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.generateThumbnail.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.generateThumbnail.post>[0]
            options: Parameters<typeof client.generateThumbnail.post>[1]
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
  const mutationDefaults = getPostGenerateThumbnailMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getModelsQueryKey() {
  return ['models', '/models'] as const
}

export function getModelsQueryOptions(options?: Parameters<typeof client.models.get>[0]) {
  return {
    queryKey: getModelsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.models.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useModels<
  TData = Extract<Awaited<ReturnType<typeof client.models.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.models.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.models.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.models.get>>, { error: null }>['data'],
          ReturnType<typeof getModelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.models.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getModelsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.models.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostModelsModelAnalyzeMutationKey() {
  return ['models', '/models/{model}/analyze', 'POST'] as const
}

export function getPostModelsModelAnalyzeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.models>['analyze']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.models>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.models>['analyze']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.models>['analyze']['post']>[0]
      options?: Parameters<ReturnType<typeof client.models>['analyze']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostModelsModelAnalyzeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.models(toValue(params)).analyze.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostModelsModelAnalyze<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.models>['analyze']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.models>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.models>['analyze']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.models>['analyze']['post']>[0]
            options?: Parameters<ReturnType<typeof client.models>['analyze']['post']>[1]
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
  const mutationDefaults = getPostModelsModelAnalyzeMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOcrMutationKey() {
  return ['ocr', '/ocr', 'POST'] as const
}

export function getPostOcrMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ocr.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ocr.post>>, { error: null }>['data'],
    TError,
    { body: Parameters<typeof client.ocr.post>[0]; options: Parameters<typeof client.ocr.post>[1] },
    TOnMutateResult
  >({
    mutationKey: getPostOcrMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocr.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcr<
  TError = Exclude<Awaited<ReturnType<typeof client.ocr.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ocr.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ocr.post>[0]
            options: Parameters<typeof client.ocr.post>[1]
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
  const mutationDefaults = getPostOcrMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTagMutationKey() {
  return ['tag', '/tag', 'POST'] as const
}

export function getPostTagMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tag.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tag.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tag.post>[0]
      options?: Parameters<typeof client.tag.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tag.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTag<
  TError = Exclude<Awaited<ReturnType<typeof client.tag.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tag.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tag.post>[0]
            options?: Parameters<typeof client.tag.post>[1]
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
  const mutationDefaults = getPostTagMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
