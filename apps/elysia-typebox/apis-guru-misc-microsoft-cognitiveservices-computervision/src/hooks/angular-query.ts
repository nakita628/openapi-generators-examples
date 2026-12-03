import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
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

export function injectPostAnalyze<
  TError = Exclude<Awaited<ReturnType<typeof client.analyze.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.analyze.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.analyze.post>[0]
          options?: Parameters<typeof client.analyze.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAnalyzeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostAreaOfInterest<
  TError = Exclude<Awaited<ReturnType<typeof client.areaOfInterest.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.areaOfInterest.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.areaOfInterest.post>[0]
          options?: Parameters<typeof client.areaOfInterest.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAreaOfInterestMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostDescribe<
  TError = Exclude<Awaited<ReturnType<typeof client.describe.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.describe.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.describe.post>[0]
          options?: Parameters<typeof client.describe.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDescribeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostDetect<
  TError = Exclude<Awaited<ReturnType<typeof client.detect.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.detect.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.detect.post>[0]
          options?: Parameters<typeof client.detect.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDetectMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostGenerateThumbnail<
  TError = Exclude<Awaited<ReturnType<typeof client.generateThumbnail.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.generateThumbnail.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.generateThumbnail.post>[0]
          options: Parameters<typeof client.generateThumbnail.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostGenerateThumbnailMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getModelsQueryKey() {
  return ['models', '/models'] as const
}

export function getModelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.models.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.models.get>>['error'], null>,
>(options?: Parameters<typeof client.models.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.models.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getModelsQueryKey>
  >({
    queryKey: getModelsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.models.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectModels<
  TData = Extract<Awaited<ReturnType<typeof client.models.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.models.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.models.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.models.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getModelsQueryOptions<TData, TError>(clientOptions), ...query }
  })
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
>(params: Parameters<typeof client.models>[0]) {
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
      const { data, error } = await client.models(params).analyze.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostModelsModelAnalyze<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.models>['analyze']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.models>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostModelsModelAnalyzeMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostOcr<
  TError = Exclude<Awaited<ReturnType<typeof client.ocr.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ocr.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ocr.post>[0]
          options: Parameters<typeof client.ocr.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostOcrMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostTag<
  TError = Exclude<Awaited<ReturnType<typeof client.tag.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<Awaited<ReturnType<typeof client.tag.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.tag.post>[0]
          options?: Parameters<typeof client.tag.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTagMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
