import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAccountKey() {
  return ['account'] as const
}

export function getOauth2Key() {
  return ['oauth2'] as const
}

export function getSignupKey() {
  return ['signup'] as const
}

export function getStatisticsKey() {
  return ['statistics'] as const
}

export function getPostAccount1PushuriKey() {
  return ['account', '/account/1/pushuri', 'POST'] as const
}

export function usePostAccount1Pushuri<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.account)['1']['pushuri']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.account)['1']['pushuri']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.account)['1']['pushuri']['post']>[0]
      options?: Parameters<(typeof client.account)['1']['pushuri']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccount1PushuriKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.account)['1']['pushuri']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.account)['1']['pushuri']['post']>[0]
        options?: Parameters<(typeof client.account)['1']['pushuri']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.account)['1']['pushuri']['post']>[0]
            options?: Parameters<(typeof client.account)['1']['pushuri']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.account['1'].pushuri.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccount2VerifyKey() {
  return ['account', '/account/2/verify', 'POST'] as const
}

export function usePostAccount2Verify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.account)['2']['verify']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.account)['2']['verify']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.account)['2']['verify']['post']>[0]
      options?: Parameters<(typeof client.account)['2']['verify']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccount2VerifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.account)['2']['verify']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.account)['2']['verify']['post']>[0]
        options?: Parameters<(typeof client.account)['2']['verify']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.account)['2']['verify']['post']>[0]
            options?: Parameters<(typeof client.account)['2']['verify']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.account['2'].verify.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOauth21AuthorizeKey(
  options: Parameters<(typeof client.oauth2)['1']['authorize']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['oauth2', '/oauth2/1/authorize', keyArgs] as const
}

export function useGetOauth21Authorize<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['1']['authorize']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.oauth2)['1']['authorize']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.oauth2)['1']['authorize']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauth21AuthorizeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.oauth2)['1']['authorize']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth2['1'].authorize.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOauth21Authorize<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['1']['authorize']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.oauth2)['1']['authorize']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.oauth2)['1']['authorize']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauth21AuthorizeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.oauth2)['1']['authorize']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth2['1'].authorize.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOauth21CodeKey() {
  return ['oauth2', '/oauth2/1/code', 'POST'] as const
}

export function usePostOauth21Code<
  TError = Exclude<Awaited<ReturnType<(typeof client.oauth2)['1']['code']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.oauth2)['1']['code']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.oauth2)['1']['code']['post']>[0]
      options?: Parameters<(typeof client.oauth2)['1']['code']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauth21CodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.oauth2)['1']['code']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.oauth2)['1']['code']['post']>[0]
        options?: Parameters<(typeof client.oauth2)['1']['code']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.oauth2)['1']['code']['post']>[0]
            options?: Parameters<(typeof client.oauth2)['1']['code']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth2['1'].code.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOauth21FileUploadKey() {
  return ['oauth2', '/oauth2/1/file/upload', 'POST'] as const
}

export function usePostOauth21FileUpload<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['1']['file']['upload']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.oauth2)['1']['file']['upload']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.oauth2)['1']['file']['upload']['post']>[0]
      options?: Parameters<(typeof client.oauth2)['1']['file']['upload']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauth21FileUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.oauth2)['1']['file']['upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.oauth2)['1']['file']['upload']['post']>[0]
        options?: Parameters<(typeof client.oauth2)['1']['file']['upload']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.oauth2)['1']['file']['upload']['post']>[0]
            options?: Parameters<(typeof client.oauth2)['1']['file']['upload']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth2['1'].file.upload.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOauth21FileUriKey(
  params: Parameters<(typeof client.oauth2)['1']['file']>[0],
) {
  return ['oauth2', '/oauth2/1/file/{uri}', params] as const
}

export function useGetOauth21FileUri<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.oauth2)['1']['file']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.oauth2)['1']['file']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.oauth2)['1']['file']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.oauth2)['1']['file']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauth21FileUriKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.oauth2)['1']['file']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth2['1'].file(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOauth21FileUri<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.oauth2)['1']['file']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.oauth2)['1']['file']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.oauth2)['1']['file']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.oauth2)['1']['file']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauth21FileUriKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.oauth2)['1']['file']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth2['1'].file(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOauth21FilesIndexKey() {
  return ['oauth2', '/oauth2/1/files/'] as const
}

export function useGetOauth21FilesIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.oauth2)['1']['files']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.oauth2)['1']['files']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.oauth2)['1']['files']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOauth21FilesIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.oauth2)['1']['files']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth2['1'].files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOauth21FilesIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.oauth2)['1']['files']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.oauth2)['1']['files']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.oauth2)['1']['files']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOauth21FilesIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.oauth2)['1']['files']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth2['1'].files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOauth21FilesIssuedKey() {
  return ['oauth2', '/oauth2/1/files/issued'] as const
}

export function useGetOauth21FilesIssued<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['1']['files']['issued']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.oauth2)['1']['files']['issued']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.oauth2)['1']['files']['issued']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOauth21FilesIssuedKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.oauth2)['1']['files']['issued']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth2['1'].files.issued.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOauth21FilesIssued<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['1']['files']['issued']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.oauth2)['1']['files']['issued']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.oauth2)['1']['files']['issued']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOauth21FilesIssuedKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.oauth2)['1']['files']['issued']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth2['1'].files.issued.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOauth21FilesIdKey(
  params: Parameters<(typeof client.oauth2)['1']['files']>[0],
) {
  return ['oauth2', '/oauth2/1/files/{id}', params] as const
}

export function useGetOauth21FilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.oauth2)['1']['files']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.oauth2)['1']['files']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.oauth2)['1']['files']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.oauth2)['1']['files']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauth21FilesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.oauth2)['1']['files']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth2['1'].files(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOauth21FilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.oauth2)['1']['files']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.oauth2)['1']['files']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.oauth2)['1']['files']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.oauth2)['1']['files']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauth21FilesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.oauth2)['1']['files']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth2['1'].files(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOauth21PullDoctypeKey() {
  return ['oauth2', '/oauth2/1/pull/doctype', 'POST'] as const
}

export function usePostOauth21PullDoctype<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['1']['pull']['doctype']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.oauth2)['1']['pull']['doctype']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.oauth2)['1']['pull']['doctype']['post']>[0]
      options?: Parameters<(typeof client.oauth2)['1']['pull']['doctype']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauth21PullDoctypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.oauth2)['1']['pull']['doctype']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.oauth2)['1']['pull']['doctype']['post']>[0]
        options?: Parameters<(typeof client.oauth2)['1']['pull']['doctype']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.oauth2)['1']['pull']['doctype']['post']>[0]
            options?: Parameters<(typeof client.oauth2)['1']['pull']['doctype']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth2['1'].pull.doctype.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOauth21PullIssuersKey() {
  return ['oauth2', '/oauth2/1/pull/issuers', 'POST'] as const
}

export function usePostOauth21PullIssuers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['1']['pull']['issuers']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.oauth2)['1']['pull']['issuers']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.oauth2)['1']['pull']['issuers']['post']>[0]
      options?: Parameters<(typeof client.oauth2)['1']['pull']['issuers']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauth21PullIssuersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.oauth2)['1']['pull']['issuers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.oauth2)['1']['pull']['issuers']['post']>[0]
        options?: Parameters<(typeof client.oauth2)['1']['pull']['issuers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.oauth2)['1']['pull']['issuers']['post']>[0]
            options?: Parameters<(typeof client.oauth2)['1']['pull']['issuers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth2['1'].pull.issuers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOauth21PullParametersKey() {
  return ['oauth2', '/oauth2/1/pull/parameters', 'POST'] as const
}

export function usePostOauth21PullParameters<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['1']['pull']['parameters']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.oauth2)['1']['pull']['parameters']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.oauth2)['1']['pull']['parameters']['post']>[0]
      options?: Parameters<(typeof client.oauth2)['1']['pull']['parameters']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauth21PullParametersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.oauth2)['1']['pull']['parameters']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.oauth2)['1']['pull']['parameters']['post']>[0]
        options?: Parameters<(typeof client.oauth2)['1']['pull']['parameters']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.oauth2)['1']['pull']['parameters']['post']>[0]
            options?: Parameters<(typeof client.oauth2)['1']['pull']['parameters']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth2['1'].pull.parameters.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOauth21PullPulldocumentKey() {
  return ['oauth2', '/oauth2/1/pull/pulldocument', 'POST'] as const
}

export function usePostOauth21PullPulldocument<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['1']['pull']['pulldocument']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.oauth2)['1']['pull']['pulldocument']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.oauth2)['1']['pull']['pulldocument']['post']>[0]
      options?: Parameters<(typeof client.oauth2)['1']['pull']['pulldocument']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauth21PullPulldocumentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.oauth2)['1']['pull']['pulldocument']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.oauth2)['1']['pull']['pulldocument']['post']>[0]
        options?: Parameters<(typeof client.oauth2)['1']['pull']['pulldocument']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.oauth2)['1']['pull']['pulldocument']['post']>[0]
            options?: Parameters<(typeof client.oauth2)['1']['pull']['pulldocument']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth2['1'].pull.pulldocument.post(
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

export function getPostOauth21RevokeKey() {
  return ['oauth2', '/oauth2/1/revoke', 'POST'] as const
}

export function usePostOauth21Revoke<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['1']['revoke']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.oauth2)['1']['revoke']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.oauth2)['1']['revoke']['post']>[0]
      options?: Parameters<(typeof client.oauth2)['1']['revoke']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauth21RevokeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.oauth2)['1']['revoke']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.oauth2)['1']['revoke']['post']>[0]
        options?: Parameters<(typeof client.oauth2)['1']['revoke']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.oauth2)['1']['revoke']['post']>[0]
            options?: Parameters<(typeof client.oauth2)['1']['revoke']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth2['1'].revoke.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOauth21TokenKey() {
  return ['oauth2', '/oauth2/1/token', 'POST'] as const
}

export function usePostOauth21Token<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['1']['token']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.oauth2)['1']['token']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.oauth2)['1']['token']['post']>[0]
      options?: Parameters<(typeof client.oauth2)['1']['token']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOauth21TokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.oauth2)['1']['token']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.oauth2)['1']['token']['post']>[0]
        options?: Parameters<(typeof client.oauth2)['1']['token']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.oauth2)['1']['token']['post']>[0]
            options?: Parameters<(typeof client.oauth2)['1']['token']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.oauth2['1'].token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOauth21UserKey() {
  return ['oauth2', '/oauth2/1/user'] as const
}

export function useGetOauth21User<
  TError = Exclude<Awaited<ReturnType<(typeof client.oauth2)['1']['user']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.oauth2)['1']['user']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.oauth2)['1']['user']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOauth21UserKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.oauth2)['1']['user']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth2['1'].user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOauth21User<
  TError = Exclude<Awaited<ReturnType<(typeof client.oauth2)['1']['user']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.oauth2)['1']['user']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.oauth2)['1']['user']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOauth21UserKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.oauth2)['1']['user']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth2['1'].user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOauth21XmlUriKey(params: Parameters<(typeof client.oauth2)['1']['xml']>[0]) {
  return ['oauth2', '/oauth2/1/xml/{uri}', params] as const
}

export function useGetOauth21XmlUri<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.oauth2)['1']['xml']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.oauth2)['1']['xml']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.oauth2)['1']['xml']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.oauth2)['1']['xml']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauth21XmlUriKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.oauth2)['1']['xml']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth2['1'].xml(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOauth21XmlUri<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.oauth2)['1']['xml']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.oauth2)['1']['xml']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.oauth2)['1']['xml']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.oauth2)['1']['xml']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOauth21XmlUriKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.oauth2)['1']['xml']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth2['1'].xml(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOauth22FilesIssuedKey() {
  return ['oauth2', '/oauth2/2/files/issued'] as const
}

export function useGetOauth22FilesIssued<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['2']['files']['issued']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.oauth2)['2']['files']['issued']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.oauth2)['2']['files']['issued']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOauth22FilesIssuedKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.oauth2)['2']['files']['issued']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth2['2'].files.issued.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOauth22FilesIssued<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['2']['files']['issued']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.oauth2)['2']['files']['issued']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.oauth2)['2']['files']['issued']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOauth22FilesIssuedKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.oauth2)['2']['files']['issued']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth2['2'].files.issued.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOauth22XmlEaadhaarKey() {
  return ['oauth2', '/oauth2/2/xml/eaadhaar'] as const
}

export function useGetOauth22XmlEaadhaar<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['2']['xml']['eaadhaar']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.oauth2)['2']['xml']['eaadhaar']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.oauth2)['2']['xml']['eaadhaar']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOauth22XmlEaadhaarKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.oauth2)['2']['xml']['eaadhaar']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth2['2'].xml.eaadhaar.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOauth22XmlEaadhaar<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.oauth2)['2']['xml']['eaadhaar']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.oauth2)['2']['xml']['eaadhaar']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.oauth2)['2']['xml']['eaadhaar']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetOauth22XmlEaadhaarKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.oauth2)['2']['xml']['eaadhaar']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.oauth2['2'].xml.eaadhaar.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSignup1DemoauthverifyKey() {
  return ['signup', '/signup/1/demoauthverify', 'POST'] as const
}

export function usePostSignup1Demoauthverify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.signup)['1']['demoauthverify']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.signup)['1']['demoauthverify']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.signup)['1']['demoauthverify']['post']>[0]
      options?: Parameters<(typeof client.signup)['1']['demoauthverify']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSignup1DemoauthverifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.signup)['1']['demoauthverify']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.signup)['1']['demoauthverify']['post']>[0]
        options?: Parameters<(typeof client.signup)['1']['demoauthverify']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.signup)['1']['demoauthverify']['post']>[0]
            options?: Parameters<(typeof client.signup)['1']['demoauthverify']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.signup['1'].demoauthverify.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSignup2DemoauthKey() {
  return ['signup', '/signup/2/demoauth', 'POST'] as const
}

export function usePostSignup2Demoauth<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.signup)['2']['demoauth']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.signup)['2']['demoauth']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.signup)['2']['demoauth']['post']>[0]
      options?: Parameters<(typeof client.signup)['2']['demoauth']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSignup2DemoauthKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.signup)['2']['demoauth']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.signup)['2']['demoauth']['post']>[0]
        options?: Parameters<(typeof client.signup)['2']['demoauth']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.signup)['2']['demoauth']['post']>[0]
            options?: Parameters<(typeof client.signup)['2']['demoauth']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.signup['2'].demoauth.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostStatistics1CountsKey() {
  return ['statistics', '/statistics/1/counts', 'POST'] as const
}

export function usePostStatistics1Counts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.statistics)['1']['counts']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.statistics)['1']['counts']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.statistics)['1']['counts']['post']>[0]
      options?: Parameters<(typeof client.statistics)['1']['counts']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStatistics1CountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.statistics)['1']['counts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.statistics)['1']['counts']['post']>[0]
        options?: Parameters<(typeof client.statistics)['1']['counts']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.statistics)['1']['counts']['post']>[0]
            options?: Parameters<(typeof client.statistics)['1']['counts']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.statistics['1'].counts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
