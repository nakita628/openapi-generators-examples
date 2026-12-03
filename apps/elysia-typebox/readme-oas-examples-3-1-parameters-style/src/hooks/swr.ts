import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAnythingKey() {
  return ['anything'] as const
}

export function getCookiesKey() {
  return ['cookies'] as const
}

export function getCookiesFormExplodedKey() {
  return ['cookies#formExploded'] as const
}

export function getCookiesFormNonExplodedKey() {
  return ['cookies#formNonExploded'] as const
}

export function getGetCookiesKey() {
  return ['cookies', '/cookies'] as const
}

export function useGetCookies<
  TError = Exclude<Awaited<ReturnType<typeof client.cookies.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.cookies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.cookies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCookiesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.cookies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cookies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCookies<
  TError = Exclude<Awaited<ReturnType<typeof client.cookies.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.cookies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.cookies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCookiesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.cookies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cookies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCookiesFormNonExplodedKey() {
  return ['cookies#formNonExploded', '/cookies#formNonExploded'] as const
}

export function useGetCookiesFormNonExploded<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cookies#formNonExploded']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cookies#formNonExploded']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['cookies#formNonExploded']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCookiesFormNonExplodedKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['cookies#formNonExploded']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['cookies#formNonExploded'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCookiesFormNonExploded<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cookies#formNonExploded']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cookies#formNonExploded']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['cookies#formNonExploded']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCookiesFormNonExplodedKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['cookies#formNonExploded']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['cookies#formNonExploded'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCookiesFormExplodedKey() {
  return ['cookies#formExploded', '/cookies#formExploded'] as const
}

export function useGetCookiesFormExploded<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cookies#formExploded']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cookies#formExploded']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['cookies#formExploded']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCookiesFormExplodedKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['cookies#formExploded']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['cookies#formExploded'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCookiesFormExploded<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['cookies#formExploded']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['cookies#formExploded']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['cookies#formExploded']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCookiesFormExplodedKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['cookies#formExploded']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['cookies#formExploded'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAnythingHeadersKey() {
  return ['anything', '/anything/headers'] as const
}

export function useGetAnythingHeaders<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.headers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.anything.headers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.anything.headers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAnythingHeadersKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.anything.headers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.anything.headers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnythingHeaders<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.headers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.anything.headers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.anything.headers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAnythingHeadersKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.anything.headers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.anything.headers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAnythingHeadersSimpleKey() {
  return ['anything', '/anything/headers/simple'] as const
}

export function useGetAnythingHeadersSimple<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.headers.simple.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.anything.headers.simple.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.anything.headers.simple.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnythingHeadersSimpleKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.anything.headers.simple.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.anything.headers.simple.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnythingHeadersSimple<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.headers.simple.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.anything.headers.simple.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.anything.headers.simple.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnythingHeadersSimpleKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.anything.headers.simple.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.anything.headers.simple.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAnythingHeadersSimpleKey() {
  return ['anything', '/anything/headers/simple', 'POST'] as const
}

export function usePostAnythingHeadersSimple<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.headers.simple.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.anything.headers.simple.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.anything.headers.simple.post>[0]
      options?: Parameters<typeof client.anything.headers.simple.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingHeadersSimpleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.anything.headers.simple.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.anything.headers.simple.post>[0]
        options?: Parameters<typeof client.anything.headers.simple.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.anything.headers.simple.post>[0]
            options?: Parameters<typeof client.anything.headers.simple.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.headers.simple.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAnythingPathPrimitiveArrayObjectKey(
  params: Parameters<typeof client.anything.path>[0],
  params2: Parameters<ReturnType<typeof client.anything.path>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path>>>[0],
) {
  return [
    'anything',
    '/anything/path/{primitive}/{array}/{object}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetAnythingPathPrimitiveArrayObject<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.anything.path>[0],
  params2: Parameters<ReturnType<typeof client.anything.path>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path>>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.anything.path>>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnythingPathPrimitiveArrayObjectKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path>>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.anything
          .path(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnythingPathPrimitiveArrayObject<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.anything.path>[0],
  params2: Parameters<ReturnType<typeof client.anything.path>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path>>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.anything.path>>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnythingPathPrimitiveArrayObjectKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path>>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.anything
          .path(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAnythingPathMatrixPrimitiveArrayObjectKey(
  params: Parameters<typeof client.anything.path.matrix>[0],
  params2: Parameters<ReturnType<typeof client.anything.path.matrix>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path.matrix>>>[0],
) {
  return [
    'anything',
    '/anything/path/matrix/{primitive}/{array}/{object}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetAnythingPathMatrixPrimitiveArrayObject<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.anything.path.matrix>[0],
  params2: Parameters<ReturnType<typeof client.anything.path.matrix>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path.matrix>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnythingPathMatrixPrimitiveArrayObjectKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.anything.path
          .matrix(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnythingPathMatrixPrimitiveArrayObject<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.anything.path.matrix>[0],
  params2: Parameters<ReturnType<typeof client.anything.path.matrix>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path.matrix>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnythingPathMatrixPrimitiveArrayObjectKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.anything.path
          .matrix(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAnythingPathMatrixPrimitiveArrayObjectKey() {
  return ['anything', '/anything/path/matrix/{primitive}/{array}/{object}', 'POST'] as const
}

export function usePostAnythingPathMatrixPrimitiveArrayObject<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.anything.path.matrix>[0],
  params2: Parameters<ReturnType<typeof client.anything.path.matrix>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path.matrix>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingPathMatrixPrimitiveArrayObjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.anything.path.matrix>>>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.path
          .matrix(params)(params2)(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAnythingPathLabelPrimitiveArrayObjectKey(
  params: Parameters<typeof client.anything.path.label>[0],
  params2: Parameters<ReturnType<typeof client.anything.path.label>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path.label>>>[0],
) {
  return [
    'anything',
    '/anything/path/label/{primitive}/{array}/{object}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetAnythingPathLabelPrimitiveArrayObject<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.anything.path.label>[0],
  params2: Parameters<ReturnType<typeof client.anything.path.label>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path.label>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnythingPathLabelPrimitiveArrayObjectKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.anything.path
          .label(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnythingPathLabelPrimitiveArrayObject<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.anything.path.label>[0],
  params2: Parameters<ReturnType<typeof client.anything.path.label>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path.label>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnythingPathLabelPrimitiveArrayObjectKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.anything.path
          .label(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAnythingPathLabelPrimitiveArrayObjectKey() {
  return ['anything', '/anything/path/label/{primitive}/{array}/{object}', 'POST'] as const
}

export function usePostAnythingPathLabelPrimitiveArrayObject<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.anything.path.label>[0],
  params2: Parameters<ReturnType<typeof client.anything.path.label>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path.label>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingPathLabelPrimitiveArrayObjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.anything.path.label>>>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.path
          .label(params)(params2)(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAnythingPathSimplePrimitiveArrayObjectKey(
  params: Parameters<typeof client.anything.path.simple>[0],
  params2: Parameters<ReturnType<typeof client.anything.path.simple>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path.simple>>>[0],
) {
  return [
    'anything',
    '/anything/path/simple/{primitive}/{array}/{object}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetAnythingPathSimplePrimitiveArrayObject<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.anything.path.simple>[0],
  params2: Parameters<ReturnType<typeof client.anything.path.simple>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path.simple>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnythingPathSimplePrimitiveArrayObjectKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.anything.path
          .simple(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnythingPathSimplePrimitiveArrayObject<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.anything.path.simple>[0],
  params2: Parameters<ReturnType<typeof client.anything.path.simple>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path.simple>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnythingPathSimplePrimitiveArrayObjectKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.anything.path
          .simple(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAnythingPathSimplePrimitiveArrayObjectKey() {
  return ['anything', '/anything/path/simple/{primitive}/{array}/{object}', 'POST'] as const
}

export function usePostAnythingPathSimplePrimitiveArrayObject<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.anything.path.simple>[0],
  params2: Parameters<ReturnType<typeof client.anything.path.simple>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.anything.path.simple>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingPathSimplePrimitiveArrayObjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.anything.path.simple>>>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.path
          .simple(params)(params2)(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAnythingQueryKey(options?: Parameters<typeof client.anything.query.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['anything', '/anything/query', keyArgs] as const
}

export function useGetAnythingQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.query.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.anything.query.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.anything.query.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnythingQueryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.anything.query.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.anything.query.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnythingQuery<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.query.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.anything.query.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.anything.query.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnythingQueryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.anything.query.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.anything.query.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAnythingQueryFormKey(
  options?: Parameters<typeof client.anything.query.form.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['anything', '/anything/query/form', keyArgs] as const
}

export function useGetAnythingQueryForm<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.query.form.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.anything.query.form.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.anything.query.form.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnythingQueryFormKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.anything.query.form.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.anything.query.form.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnythingQueryForm<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.query.form.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.anything.query.form.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.anything.query.form.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnythingQueryFormKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.anything.query.form.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.anything.query.form.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAnythingQueryFormKey() {
  return ['anything', '/anything/query/form', 'POST'] as const
}

export function usePostAnythingQueryForm<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.query.form.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.anything.query.form.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.anything.query.form.post>[0]
      options?: Parameters<typeof client.anything.query.form.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingQueryFormKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.anything.query.form.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.anything.query.form.post>[0]
        options?: Parameters<typeof client.anything.query.form.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.anything.query.form.post>[0]
            options?: Parameters<typeof client.anything.query.form.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything.query.form.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAnythingQuerySpaceDelimitedKey(
  options?: Parameters<typeof client.anything.query.spaceDelimited.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['anything', '/anything/query/spaceDelimited', keyArgs] as const
}

export function useGetAnythingQuerySpaceDelimited<
  TError = Exclude<
    Awaited<ReturnType<typeof client.anything.query.spaceDelimited.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.anything.query.spaceDelimited.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.anything.query.spaceDelimited.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnythingQuerySpaceDelimitedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.anything.query.spaceDelimited.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.anything.query.spaceDelimited.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnythingQuerySpaceDelimited<
  TError = Exclude<
    Awaited<ReturnType<typeof client.anything.query.spaceDelimited.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.anything.query.spaceDelimited.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.anything.query.spaceDelimited.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnythingQuerySpaceDelimitedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.anything.query.spaceDelimited.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.anything.query.spaceDelimited.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAnythingQueryPipeDelimitedKey(
  options?: Parameters<typeof client.anything.query.pipeDelimited.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['anything', '/anything/query/pipeDelimited', keyArgs] as const
}

export function useGetAnythingQueryPipeDelimited<
  TError = Exclude<
    Awaited<ReturnType<typeof client.anything.query.pipeDelimited.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.anything.query.pipeDelimited.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.anything.query.pipeDelimited.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnythingQueryPipeDelimitedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.anything.query.pipeDelimited.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.anything.query.pipeDelimited.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnythingQueryPipeDelimited<
  TError = Exclude<
    Awaited<ReturnType<typeof client.anything.query.pipeDelimited.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.anything.query.pipeDelimited.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.anything.query.pipeDelimited.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnythingQueryPipeDelimitedKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.anything.query.pipeDelimited.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.anything.query.pipeDelimited.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAnythingQueryDeepObjectKey(
  options?: Parameters<typeof client.anything.query.deepObject.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['anything', '/anything/query/deepObject', keyArgs] as const
}

export function useGetAnythingQueryDeepObject<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.query.deepObject.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.anything.query.deepObject.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.anything.query.deepObject.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnythingQueryDeepObjectKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.anything.query.deepObject.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.anything.query.deepObject.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnythingQueryDeepObject<
  TError = Exclude<Awaited<ReturnType<typeof client.anything.query.deepObject.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.anything.query.deepObject.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.anything.query.deepObject.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnythingQueryDeepObjectKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.anything.query.deepObject.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.anything.query.deepObject.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAnythingFormDataKey() {
  return ['anything', '/anything/form-data', 'POST'] as const
}

export function usePostAnythingFormData<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['form-data']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['form-data']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.anything)['form-data']['post']>[0]
      options?: Parameters<(typeof client.anything)['form-data']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingFormDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.anything)['form-data']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.anything)['form-data']['post']>[0]
        options?: Parameters<(typeof client.anything)['form-data']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.anything)['form-data']['post']>[0]
            options?: Parameters<(typeof client.anything)['form-data']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything['form-data'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAnythingFormDataFormKey() {
  return ['anything', '/anything/form-data/form', 'PUT'] as const
}

export function usePutAnythingFormDataForm<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['form-data']['form']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['form-data']['form']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.anything)['form-data']['form']['put']>[0]
      options?: Parameters<(typeof client.anything)['form-data']['form']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAnythingFormDataFormKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.anything)['form-data']['form']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.anything)['form-data']['form']['put']>[0]
        options?: Parameters<(typeof client.anything)['form-data']['form']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.anything)['form-data']['form']['put']>[0]
            options?: Parameters<(typeof client.anything)['form-data']['form']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything['form-data'].form.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAnythingFormDataFormKey() {
  return ['anything', '/anything/form-data/form', 'POST'] as const
}

export function usePostAnythingFormDataForm<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['form-data']['form']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['form-data']['form']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.anything)['form-data']['form']['post']>[0]
      options?: Parameters<(typeof client.anything)['form-data']['form']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingFormDataFormKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.anything)['form-data']['form']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.anything)['form-data']['form']['post']>[0]
        options?: Parameters<(typeof client.anything)['form-data']['form']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.anything)['form-data']['form']['post']>[0]
            options?: Parameters<(typeof client.anything)['form-data']['form']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything['form-data'].form.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAnythingFormDataSpaceDelimitedKey() {
  return ['anything', '/anything/form-data/spaceDelimited', 'POST'] as const
}

export function usePostAnythingFormDataSpaceDelimited<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['form-data']['spaceDelimited']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['form-data']['spaceDelimited']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.anything)['form-data']['spaceDelimited']['post']>[0]
      options?: Parameters<(typeof client.anything)['form-data']['spaceDelimited']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingFormDataSpaceDelimitedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.anything)['form-data']['spaceDelimited']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.anything)['form-data']['spaceDelimited']['post']>[0]
        options?: Parameters<(typeof client.anything)['form-data']['spaceDelimited']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.anything)['form-data']['spaceDelimited']['post']>[0]
            options?: Parameters<(typeof client.anything)['form-data']['spaceDelimited']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything['form-data'].spaceDelimited.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAnythingFormDataPipeDelimitedKey() {
  return ['anything', '/anything/form-data/pipeDelimited', 'POST'] as const
}

export function usePostAnythingFormDataPipeDelimited<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['form-data']['pipeDelimited']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['form-data']['pipeDelimited']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.anything)['form-data']['pipeDelimited']['post']>[0]
      options?: Parameters<(typeof client.anything)['form-data']['pipeDelimited']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAnythingFormDataPipeDelimitedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.anything)['form-data']['pipeDelimited']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.anything)['form-data']['pipeDelimited']['post']>[0]
        options?: Parameters<(typeof client.anything)['form-data']['pipeDelimited']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.anything)['form-data']['pipeDelimited']['post']>[0]
            options?: Parameters<(typeof client.anything)['form-data']['pipeDelimited']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.anything['form-data'].pipeDelimited.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAnythingFormDataDeepObjectKey() {
  return ['anything', '/anything/form-data/deepObject'] as const
}

export function useGetAnythingFormDataDeepObject<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['form-data']['deepObject']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['form-data']['deepObject']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.anything)['form-data']['deepObject']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnythingFormDataDeepObjectKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.anything)['form-data']['deepObject']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.anything['form-data'].deepObject.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAnythingFormDataDeepObject<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.anything)['form-data']['deepObject']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.anything)['form-data']['deepObject']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.anything)['form-data']['deepObject']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAnythingFormDataDeepObjectKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.anything)['form-data']['deepObject']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.anything['form-data'].deepObject.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
