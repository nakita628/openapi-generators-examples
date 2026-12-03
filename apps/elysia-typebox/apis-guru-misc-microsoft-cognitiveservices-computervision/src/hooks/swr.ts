import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostAnalyzeKey() {
  return ['analyze', '/analyze', 'POST'] as const
}

export function usePostAnalyze<
  TError = Exclude<Awaited<ReturnType<typeof client.analyze.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.analyze.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.analyze.post>[0]
      options?: Parameters<typeof client.analyze.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnalyzeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.analyze.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.analyze.post>[0]
        options?: Parameters<typeof client.analyze.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.analyze.post>[0]
            options?: Parameters<typeof client.analyze.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.analyze.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAreaOfInterestKey() {
  return ['areaOfInterest', '/areaOfInterest', 'POST'] as const
}

export function usePostAreaOfInterest<
  TError = Exclude<Awaited<ReturnType<typeof client.areaOfInterest.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.areaOfInterest.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.areaOfInterest.post>[0]
      options?: Parameters<typeof client.areaOfInterest.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAreaOfInterestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.areaOfInterest.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.areaOfInterest.post>[0]
        options?: Parameters<typeof client.areaOfInterest.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.areaOfInterest.post>[0]
            options?: Parameters<typeof client.areaOfInterest.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.areaOfInterest.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDescribeKey() {
  return ['describe', '/describe', 'POST'] as const
}

export function usePostDescribe<
  TError = Exclude<Awaited<ReturnType<typeof client.describe.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.describe.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.describe.post>[0]
      options?: Parameters<typeof client.describe.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDescribeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.describe.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.describe.post>[0]
        options?: Parameters<typeof client.describe.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.describe.post>[0]
            options?: Parameters<typeof client.describe.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.describe.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDetectKey() {
  return ['detect', '/detect', 'POST'] as const
}

export function usePostDetect<
  TError = Exclude<Awaited<ReturnType<typeof client.detect.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.detect.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.detect.post>[0]
      options?: Parameters<typeof client.detect.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDetectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.detect.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.detect.post>[0]
        options?: Parameters<typeof client.detect.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.detect.post>[0]
            options?: Parameters<typeof client.detect.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.detect.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGenerateThumbnailKey() {
  return ['generateThumbnail', '/generateThumbnail', 'POST'] as const
}

export function usePostGenerateThumbnail<
  TError = Exclude<Awaited<ReturnType<typeof client.generateThumbnail.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.generateThumbnail.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.generateThumbnail.post>[0]
      options: Parameters<typeof client.generateThumbnail.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGenerateThumbnailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.generateThumbnail.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.generateThumbnail.post>[0]
        options: Parameters<typeof client.generateThumbnail.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.generateThumbnail.post>[0]
            options: Parameters<typeof client.generateThumbnail.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.generateThumbnail.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetModelsKey() {
  return ['models', '/models'] as const
}

export function useGetModels<
  TError = Exclude<Awaited<ReturnType<typeof client.models.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.models.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.models.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetModelsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.models.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetModels<
  TError = Exclude<Awaited<ReturnType<typeof client.models.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.models.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.models.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetModelsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.models.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostModelsModelAnalyzeKey() {
  return ['models', '/models/{model}/analyze', 'POST'] as const
}

export function usePostModelsModelAnalyze<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.models>['analyze']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.models>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.models>['analyze']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.models>['analyze']['post']>[0]
        options?: Parameters<ReturnType<typeof client.models>['analyze']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostModelsModelAnalyzeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.models>['analyze']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.models>['analyze']['post']>[0]
        options?: Parameters<ReturnType<typeof client.models>['analyze']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.models>['analyze']['post']>[0]
            options?: Parameters<ReturnType<typeof client.models>['analyze']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.models(params).analyze.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcrKey() {
  return ['ocr', '/ocr', 'POST'] as const
}

export function usePostOcr<
  TError = Exclude<Awaited<ReturnType<typeof client.ocr.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ocr.post>>, { error: null }>['data'],
    TError,
    Key,
    { body: Parameters<typeof client.ocr.post>[0]; options: Parameters<typeof client.ocr.post>[1] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcrKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ocr.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ocr.post>[0]
        options: Parameters<typeof client.ocr.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ocr.post>[0]
            options: Parameters<typeof client.ocr.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ocr.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTagKey() {
  return ['tag', '/tag', 'POST'] as const
}

export function usePostTag<
  TError = Exclude<Awaited<ReturnType<typeof client.tag.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tag.post>>, { error: null }>['data'],
    TError,
    Key,
    { body: Parameters<typeof client.tag.post>[0]; options?: Parameters<typeof client.tag.post>[1] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tag.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tag.post>[0]
        options?: Parameters<typeof client.tag.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tag.post>[0]
            options?: Parameters<typeof client.tag.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tag.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
