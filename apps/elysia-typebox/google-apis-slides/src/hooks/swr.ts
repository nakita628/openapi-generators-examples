import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1PresentationsKey() {
  return ['v1', '/v1/presentations', 'POST'] as const
}

export function usePostV1Presentations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.presentations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.presentations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.presentations.post>[0]
      options?: Parameters<typeof client.v1.presentations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PresentationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.presentations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.presentations.post>[0]
        options?: Parameters<typeof client.v1.presentations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.presentations.post>[0]
            options?: Parameters<typeof client.v1.presentations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.presentations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PresentationsPresentationIdKey(
  params: Parameters<typeof client.v1.presentations>[0],
) {
  return ['v1', '/v1/presentations/{presentationId}', params] as const
}

export function useGetV1PresentationsPresentationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.presentations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.presentations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.presentations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.presentations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PresentationsPresentationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.presentations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.presentations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PresentationsPresentationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.presentations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.presentations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.presentations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.presentations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PresentationsPresentationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.presentations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.presentations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PresentationsPresentationIdPagesPageObjectIdKey(
  params: Parameters<typeof client.v1.presentations>[0],
  params2: Parameters<ReturnType<typeof client.v1.presentations>['pages']>[0],
) {
  return ['v1', '/v1/presentations/{presentationId}/pages/{pageObjectId}', params, params2] as const
}

export function useGetV1PresentationsPresentationIdPagesPageObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.presentations>[0],
  params2: Parameters<ReturnType<typeof client.v1.presentations>['pages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PresentationsPresentationIdPagesPageObjectIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .presentations(params)
          .pages(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PresentationsPresentationIdPagesPageObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.presentations>[0],
  params2: Parameters<ReturnType<typeof client.v1.presentations>['pages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PresentationsPresentationIdPagesPageObjectIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .presentations(params)
          .pages(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PresentationsPresentationIdPagesPageObjectIdThumbnailKey(
  params: Parameters<typeof client.v1.presentations>[0],
  params2: Parameters<ReturnType<typeof client.v1.presentations>['pages']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['thumbnail']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/presentations/{presentationId}/pages/{pageObjectId}/thumbnail',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1PresentationsPresentationIdPagesPageObjectIdThumbnail<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['thumbnail']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.presentations>[0],
  params2: Parameters<ReturnType<typeof client.v1.presentations>['pages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['thumbnail']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['thumbnail']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PresentationsPresentationIdPagesPageObjectIdThumbnailKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['thumbnail']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .presentations(params)
          .pages(params2)
          .thumbnail.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PresentationsPresentationIdPagesPageObjectIdThumbnail<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['thumbnail']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.presentations>[0],
  params2: Parameters<ReturnType<typeof client.v1.presentations>['pages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['thumbnail']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['thumbnail']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PresentationsPresentationIdPagesPageObjectIdThumbnailKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.presentations>['pages']>['thumbnail']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .presentations(params)
          .pages(params2)
          .thumbnail.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
