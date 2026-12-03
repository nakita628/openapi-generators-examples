import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getGetApiAuthorsIdKey(
  params: Parameters<typeof client.api.authors>[0],
  options?: Parameters<ReturnType<typeof client.api.authors>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/authors/{id}', params, keyArgs] as const
}

export function useGetApiAuthorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.authors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.authors>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.authors>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAuthorsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.authors>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.authors(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAuthorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.authors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.authors>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.authors>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAuthorsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.authors>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.authors(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiAuthorsIdKey() {
  return ['api', '/api/authors/{id}', 'DELETE'] as const
}

export function useDeleteApiAuthorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.authors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.authors>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.authors>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.authors>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiAuthorsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.authors>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.authors>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.authors>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.authors>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.authors>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.authors(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiAuthorsIdKey() {
  return ['api', '/api/authors/{id}', 'PATCH'] as const
}

export function usePatchApiAuthorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.authors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.authors>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.authors>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.authors>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiAuthorsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.authors>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.authors>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.authors>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.authors>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.authors>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.authors(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiAuthorsIdImageKey(params: Parameters<typeof client.api.authors>[0]) {
  return ['api', '/api/authors/{id}/image', params] as const
}

export function useGetApiAuthorsIdImage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.authors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.authors>['image']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAuthorsIdImageKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.authors(params).image.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiAuthorsIdImage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.authors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.authors>['image']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiAuthorsIdImageKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.authors(params).image.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAuthorsIdImageKey() {
  return ['api', '/api/authors/{id}/image', 'POST'] as const
}

export function usePostApiAuthorsIdImage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.authors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.authors>['image']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.authors>['image']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAuthorsIdImageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.authors>['image']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.authors>['image']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.authors>['image']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.authors>['image']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.authors(params).image.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiAuthorsIdImageKey() {
  return ['api', '/api/authors/{id}/image', 'DELETE'] as const
}

export function useDeleteApiAuthorsIdImage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.authors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.authors>['image']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.authors>['image']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiAuthorsIdImageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.authors>['image']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.authors>['image']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.authors>['image']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.authors>['image']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.authors(params).image.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiAuthorsIdImageKey() {
  return ['api', '/api/authors/{id}/image', 'PATCH'] as const
}

export function usePatchApiAuthorsIdImage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.authors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.authors>['image']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.authors>['image']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiAuthorsIdImageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.authors>['image']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.authors>['image']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.authors>['image']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.authors>['image']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.authors>['image']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.authors(params).image.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAuthorsIdMatchKey() {
  return ['api', '/api/authors/{id}/match', 'POST'] as const
}

export function usePostApiAuthorsIdMatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.authors>['match']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.authors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.authors>['match']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.authors>['match']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.authors>['match']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAuthorsIdMatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.authors>['match']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.authors>['match']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.authors>['match']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.authors>['match']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.authors>['match']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.authors(params).match.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiEmailsSettingsKey() {
  return ['api', '/api/emails/settings'] as const
}

export function useGetApiEmailsSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.api.emails.settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.emails.settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.emails.settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiEmailsSettingsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.emails.settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.emails.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiEmailsSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.api.emails.settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.emails.settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.emails.settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiEmailsSettingsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.emails.settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.emails.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiEmailsSettingsKey() {
  return ['api', '/api/emails/settings', 'PATCH'] as const
}

export function usePatchApiEmailsSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.api.emails.settings.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.emails.settings.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.emails.settings.patch>[0]
      options?: Parameters<typeof client.api.emails.settings.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiEmailsSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.emails.settings.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.emails.settings.patch>[0]
        options?: Parameters<typeof client.api.emails.settings.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.emails.settings.patch>[0]
            options?: Parameters<typeof client.api.emails.settings.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.emails.settings.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiEmailsTestKey() {
  return ['api', '/api/emails/test', 'POST'] as const
}

export function usePostApiEmailsTest<
  TError = Exclude<Awaited<ReturnType<typeof client.api.emails.test.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.emails.test.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.emails.test.post>[0]
      options?: Parameters<typeof client.api.emails.test.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiEmailsTestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.emails.test.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.emails.test.post>[0]
        options?: Parameters<typeof client.api.emails.test.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.emails.test.post>[0]
            options?: Parameters<typeof client.api.emails.test.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.emails.test.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiEmailsEreaderDevicesKey() {
  return ['api', '/api/emails/ereader-devices', 'POST'] as const
}

export function usePostApiEmailsEreaderDevices<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.emails)['ereader-devices']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.emails)['ereader-devices']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.emails)['ereader-devices']['post']>[0]
      options?: Parameters<(typeof client.api.emails)['ereader-devices']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiEmailsEreaderDevicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.emails)['ereader-devices']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.emails)['ereader-devices']['post']>[0]
        options?: Parameters<(typeof client.api.emails)['ereader-devices']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.emails)['ereader-devices']['post']>[0]
            options?: Parameters<(typeof client.api.emails)['ereader-devices']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.emails['ereader-devices'].post(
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

export function getPostApiEmailsSendEbookToDeviceKey() {
  return ['api', '/api/emails/send-ebook-to-device', 'POST'] as const
}

export function usePostApiEmailsSendEbookToDevice<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.emails)['send-ebook-to-device']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.emails)['send-ebook-to-device']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.emails)['send-ebook-to-device']['post']>[0]
      options?: Parameters<(typeof client.api.emails)['send-ebook-to-device']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiEmailsSendEbookToDeviceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.emails)['send-ebook-to-device']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.emails)['send-ebook-to-device']['post']>[0]
        options?: Parameters<(typeof client.api.emails)['send-ebook-to-device']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.emails)['send-ebook-to-device']['post']>[0]
            options?: Parameters<(typeof client.api.emails)['send-ebook-to-device']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.emails['send-ebook-to-device'].post(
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

export function getGetApiLibrariesKey() {
  return ['api', '/api/libraries'] as const
}

export function useGetApiLibraries<
  TError = Exclude<Awaited<ReturnType<typeof client.api.libraries.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.libraries.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.libraries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiLibrariesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.libraries.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.libraries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLibraries<
  TError = Exclude<Awaited<ReturnType<typeof client.api.libraries.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.libraries.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.libraries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiLibrariesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.libraries.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.libraries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiLibrariesKey() {
  return ['api', '/api/libraries', 'POST'] as const
}

export function usePostApiLibraries<
  TError = Exclude<Awaited<ReturnType<typeof client.api.libraries.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.libraries.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.libraries.post>[0]
      options?: Parameters<typeof client.api.libraries.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiLibrariesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.libraries.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.libraries.post>[0]
        options?: Parameters<typeof client.api.libraries.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.libraries.post>[0]
            options?: Parameters<typeof client.api.libraries.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.libraries.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiLibrariesIdKey(
  params: Parameters<typeof client.api.libraries>[0],
  options?: Parameters<ReturnType<typeof client.api.libraries>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/libraries/{id}', params, keyArgs] as const
}

export function useGetApiLibrariesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.libraries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.libraries>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.libraries>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLibrariesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.libraries>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.libraries(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLibrariesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.libraries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.libraries>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.libraries>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLibrariesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.libraries>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.libraries(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiLibrariesIdKey() {
  return ['api', '/api/libraries/{id}', 'DELETE'] as const
}

export function useDeleteApiLibrariesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.libraries>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.libraries>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.libraries>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.libraries>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiLibrariesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.libraries>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.libraries>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.libraries>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.libraries>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.libraries>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.libraries(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiLibrariesIdKey() {
  return ['api', '/api/libraries/{id}', 'PATCH'] as const
}

export function usePatchApiLibrariesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.libraries>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.libraries>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.libraries>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.libraries>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiLibrariesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.libraries>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.libraries>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.libraries>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.libraries>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.libraries>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.libraries(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiLibrariesIdAuthorsKey(params: Parameters<typeof client.api.libraries>[0]) {
  return ['api', '/api/libraries/{id}/authors', params] as const
}

export function useGetApiLibrariesIdAuthors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['authors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.libraries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.libraries>['authors']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.libraries>['authors']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLibrariesIdAuthorsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.libraries>['authors']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.libraries(params).authors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLibrariesIdAuthors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['authors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.libraries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.libraries>['authors']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.libraries>['authors']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLibrariesIdAuthorsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.libraries>['authors']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.libraries(params).authors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiLibrariesIdItemsKey(
  params: Parameters<typeof client.api.libraries>[0],
  options?: Parameters<ReturnType<typeof client.api.libraries>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/libraries/{id}/items', params, keyArgs] as const
}

export function useGetApiLibrariesIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.libraries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.libraries>['items']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.libraries>['items']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLibrariesIdItemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.libraries>['items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.libraries(params).items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLibrariesIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.libraries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.libraries>['items']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.libraries>['items']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLibrariesIdItemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.libraries>['items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.libraries(params).items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiLibrariesIdIssuesKey() {
  return ['api', '/api/libraries/{id}/issues', 'DELETE'] as const
}

export function useDeleteApiLibrariesIdIssues<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['issues']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.libraries>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.libraries>['issues']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.libraries>['issues']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.libraries>['issues']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiLibrariesIdIssuesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.libraries>['issues']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.libraries>['issues']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.libraries>['issues']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.libraries>['issues']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.libraries>['issues']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .libraries(params)
          .issues.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiLibrariesIdSeriesKey(
  params: Parameters<typeof client.api.libraries>[0],
  options?: Parameters<ReturnType<typeof client.api.libraries>['series']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/libraries/{id}/series', params, keyArgs] as const
}

export function useGetApiLibrariesIdSeries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['series']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.libraries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.libraries>['series']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.libraries>['series']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLibrariesIdSeriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.libraries>['series']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.libraries(params).series.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLibrariesIdSeries<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.libraries>['series']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.libraries>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.libraries>['series']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.libraries>['series']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLibrariesIdSeriesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.libraries>['series']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.libraries(params).series.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiLibrariesIdSeriesSeriesIdKey(
  params: Parameters<typeof client.api.libraries>[0],
  params2: Parameters<ReturnType<typeof client.api.libraries>['series']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.libraries>['series']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/libraries/{id}/series/{seriesId}', params, params2, keyArgs] as const
}

export function useGetApiLibrariesIdSeriesSeriesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.libraries>['series']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.libraries>[0],
  params2: Parameters<ReturnType<typeof client.api.libraries>['series']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.libraries>['series']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.libraries>['series']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLibrariesIdSeriesSeriesIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.libraries>['series']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .libraries(params)
          .series(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiLibrariesIdSeriesSeriesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.libraries>['series']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.libraries>[0],
  params2: Parameters<ReturnType<typeof client.api.libraries>['series']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.libraries>['series']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.libraries>['series']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiLibrariesIdSeriesSeriesIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.libraries>['series']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .libraries(params)
          .series(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiNotificationsKey() {
  return ['api', '/api/notifications'] as const
}

export function useGetApiNotifications<
  TError = Exclude<Awaited<ReturnType<typeof client.api.notifications.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.notifications.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.notifications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiNotificationsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.notifications.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.notifications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiNotifications<
  TError = Exclude<Awaited<ReturnType<typeof client.api.notifications.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.notifications.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.notifications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiNotificationsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.notifications.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.notifications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiNotificationsKey() {
  return ['api', '/api/notifications', 'POST'] as const
}

export function usePostApiNotifications<
  TError = Exclude<Awaited<ReturnType<typeof client.api.notifications.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.notifications.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.notifications.post>[0]
      options?: Parameters<typeof client.api.notifications.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiNotificationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.notifications.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.notifications.post>[0]
        options?: Parameters<typeof client.api.notifications.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.notifications.post>[0]
            options?: Parameters<typeof client.api.notifications.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.notifications.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiNotificationsKey() {
  return ['api', '/api/notifications', 'PATCH'] as const
}

export function usePatchApiNotifications<
  TError = Exclude<Awaited<ReturnType<typeof client.api.notifications.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.notifications.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.notifications.patch>[0]
      options?: Parameters<typeof client.api.notifications.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiNotificationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.notifications.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.notifications.patch>[0]
        options?: Parameters<typeof client.api.notifications.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.notifications.patch>[0]
            options?: Parameters<typeof client.api.notifications.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.notifications.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiNotificationdataKey() {
  return ['api', '/api/notificationdata'] as const
}

export function useGetApiNotificationdata<
  TError = Exclude<Awaited<ReturnType<typeof client.api.notificationdata.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.notificationdata.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.notificationdata.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiNotificationdataKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.notificationdata.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.notificationdata.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiNotificationdata<
  TError = Exclude<Awaited<ReturnType<typeof client.api.notificationdata.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.notificationdata.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.notificationdata.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiNotificationdataKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.notificationdata.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.notificationdata.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiNotificationsTestKey(
  options?: Parameters<typeof client.api.notifications.test.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/notifications/test', keyArgs] as const
}

export function useGetApiNotificationsTest<
  TError = Exclude<Awaited<ReturnType<typeof client.api.notifications.test.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.notifications.test.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.notifications.test.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiNotificationsTestKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.notifications.test.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.notifications.test.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiNotificationsTest<
  TError = Exclude<Awaited<ReturnType<typeof client.api.notifications.test.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.notifications.test.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.notifications.test.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiNotificationsTestKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.notifications.test.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.notifications.test.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiNotificationsIdKey() {
  return ['api', '/api/notifications/{id}', 'DELETE'] as const
}

export function useDeleteApiNotificationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.notifications>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.notifications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.notifications>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.notifications>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.notifications>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiNotificationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.notifications>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.notifications>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.notifications>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.notifications>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.notifications>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.notifications(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiNotificationsIdKey() {
  return ['api', '/api/notifications/{id}', 'PATCH'] as const
}

export function usePatchApiNotificationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.notifications>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.notifications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.notifications>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.notifications>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.notifications>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiNotificationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.notifications>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.notifications>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.notifications>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.notifications>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.notifications>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.notifications(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiNotificationsIdTestKey(
  params: Parameters<typeof client.api.notifications>[0],
) {
  return ['api', '/api/notifications/{id}/test', params] as const
}

export function useGetApiNotificationsIdTest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.notifications>['test']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.notifications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.notifications>['test']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.notifications>['test']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiNotificationsIdTestKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.notifications>['test']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.notifications(params).test.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiNotificationsIdTest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.notifications>['test']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.notifications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.notifications>['test']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.notifications>['test']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiNotificationsIdTestKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.notifications>['test']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.notifications(params).test.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiPodcastsKey() {
  return ['api', '/api/podcasts', 'POST'] as const
}

export function usePostApiPodcasts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.podcasts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.podcasts.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.podcasts.post>[0]
      options?: Parameters<typeof client.api.podcasts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPodcastsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.podcasts.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.podcasts.post>[0]
        options?: Parameters<typeof client.api.podcasts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.podcasts.post>[0]
            options?: Parameters<typeof client.api.podcasts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.podcasts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiPodcastsFeedKey() {
  return ['api', '/api/podcasts/feed', 'POST'] as const
}

export function usePostApiPodcastsFeed<
  TError = Exclude<Awaited<ReturnType<typeof client.api.podcasts.feed.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.podcasts.feed.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.podcasts.feed.post>[0]
      options?: Parameters<typeof client.api.podcasts.feed.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPodcastsFeedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.podcasts.feed.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.podcasts.feed.post>[0]
        options?: Parameters<typeof client.api.podcasts.feed.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.podcasts.feed.post>[0]
            options?: Parameters<typeof client.api.podcasts.feed.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.podcasts.feed.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiPodcastsOpmlParseKey() {
  return ['api', '/api/podcasts/opml/parse', 'POST'] as const
}

export function usePostApiPodcastsOpmlParse<
  TError = Exclude<Awaited<ReturnType<typeof client.api.podcasts.opml.parse.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.podcasts.opml.parse.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.podcasts.opml.parse.post>[0]
      options?: Parameters<typeof client.api.podcasts.opml.parse.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPodcastsOpmlParseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.podcasts.opml.parse.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.podcasts.opml.parse.post>[0]
        options?: Parameters<typeof client.api.podcasts.opml.parse.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.podcasts.opml.parse.post>[0]
            options?: Parameters<typeof client.api.podcasts.opml.parse.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.podcasts.opml.parse.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiPodcastsOpmlCreateKey() {
  return ['api', '/api/podcasts/opml/create', 'POST'] as const
}

export function usePostApiPodcastsOpmlCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.podcasts.opml.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.podcasts.opml.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.podcasts.opml.create.post>[0]
      options?: Parameters<typeof client.api.podcasts.opml.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPodcastsOpmlCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.podcasts.opml.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.podcasts.opml.create.post>[0]
        options?: Parameters<typeof client.api.podcasts.opml.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.podcasts.opml.create.post>[0]
            options?: Parameters<typeof client.api.podcasts.opml.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.podcasts.opml.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPodcastsIdChecknewKey(
  params: Parameters<typeof client.api.podcasts>[0],
  options?: Parameters<ReturnType<typeof client.api.podcasts>['checknew']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/podcasts/{id}/checknew', params, keyArgs] as const
}

export function useGetApiPodcastsIdChecknew<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['checknew']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.podcasts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['checknew']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.podcasts>['checknew']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPodcastsIdChecknewKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['checknew']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.podcasts(params).checknew.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPodcastsIdChecknew<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['checknew']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.podcasts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['checknew']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.podcasts>['checknew']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPodcastsIdChecknewKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['checknew']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.podcasts(params).checknew.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPodcastsIdClearQueueKey(
  params: Parameters<typeof client.api.podcasts>[0],
) {
  return ['api', '/api/podcasts/{id}/clear-queue', params] as const
}

export function useGetApiPodcastsIdClearQueue<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['clear-queue']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.podcasts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['clear-queue']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.podcasts>['clear-queue']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPodcastsIdClearQueueKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['clear-queue']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.podcasts(params)['clear-queue'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPodcastsIdClearQueue<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['clear-queue']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.podcasts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['clear-queue']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.podcasts>['clear-queue']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPodcastsIdClearQueueKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['clear-queue']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.podcasts(params)['clear-queue'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPodcastsIdDownloadsKey(params: Parameters<typeof client.api.podcasts>[0]) {
  return ['api', '/api/podcasts/{id}/downloads', params] as const
}

export function useGetApiPodcastsIdDownloads<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['downloads']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.podcasts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['downloads']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.podcasts>['downloads']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPodcastsIdDownloadsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['downloads']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.podcasts(params).downloads.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPodcastsIdDownloads<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['downloads']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.podcasts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['downloads']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.podcasts>['downloads']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPodcastsIdDownloadsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['downloads']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.podcasts(params).downloads.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiPodcastsIdSearchEpisodeKey(
  params: Parameters<typeof client.api.podcasts>[0],
  options: Parameters<ReturnType<typeof client.api.podcasts>['search-episode']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/podcasts/{id}/search-episode', params, keyArgs] as const
}

export function useGetApiPodcastsIdSearchEpisode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['search-episode']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.podcasts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['search-episode']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.podcasts>['search-episode']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPodcastsIdSearchEpisodeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['search-episode']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .podcasts(params)
          ['search-episode'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPodcastsIdSearchEpisode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['search-episode']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.podcasts>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['search-episode']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.podcasts>['search-episode']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPodcastsIdSearchEpisodeKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['search-episode']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .podcasts(params)
          ['search-episode'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiPodcastsIdDownloadEpisodesKey() {
  return ['api', '/api/podcasts/{id}/download-episodes', 'POST'] as const
}

export function usePostApiPodcastsIdDownloadEpisodes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.podcasts>['download-episodes']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.podcasts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['download-episodes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.podcasts>['download-episodes']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.podcasts>['download-episodes']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPodcastsIdDownloadEpisodesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['download-episodes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.podcasts>['download-episodes']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.podcasts>['download-episodes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.podcasts>['download-episodes']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.podcasts>['download-episodes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .podcasts(params)
          ['download-episodes'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiPodcastsIdMatchEpisodesKey() {
  return ['api', '/api/podcasts/{id}/match-episodes', 'POST'] as const
}

export function usePostApiPodcastsIdMatchEpisodes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['match-episodes']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.podcasts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['match-episodes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.podcasts>['match-episodes']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.podcasts>['match-episodes']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiPodcastsIdMatchEpisodesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.podcasts>['match-episodes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.podcasts>['match-episodes']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.podcasts>['match-episodes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.podcasts>['match-episodes']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.podcasts>['match-episodes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .podcasts(params)
          ['match-episodes'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiPodcastsIdEpisodeEpisodeIdKey(
  params: Parameters<typeof client.api.podcasts>[0],
  params2: Parameters<ReturnType<typeof client.api.podcasts>['episode']>[0],
) {
  return ['api', '/api/podcasts/{id}/episode/{episodeId}', params, params2] as const
}

export function useGetApiPodcastsIdEpisodeEpisodeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.podcasts>[0],
  params2: Parameters<ReturnType<typeof client.api.podcasts>['episode']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPodcastsIdEpisodeEpisodeIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .podcasts(params)
          .episode(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiPodcastsIdEpisodeEpisodeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.podcasts>[0],
  params2: Parameters<ReturnType<typeof client.api.podcasts>['episode']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiPodcastsIdEpisodeEpisodeIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api
          .podcasts(params)
          .episode(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiPodcastsIdEpisodeEpisodeIdKey() {
  return ['api', '/api/podcasts/{id}/episode/{episodeId}', 'DELETE'] as const
}

export function useDeleteApiPodcastsIdEpisodeEpisodeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.podcasts>[0],
  params2: Parameters<ReturnType<typeof client.api.podcasts>['episode']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiPodcastsIdEpisodeEpisodeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['delete']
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
              ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .podcasts(params)
          .episode(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiPodcastsIdEpisodeEpisodeIdKey() {
  return ['api', '/api/podcasts/{id}/episode/{episodeId}', 'PATCH'] as const
}

export function usePatchApiPodcastsIdEpisodeEpisodeId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.podcasts>[0],
  params2: Parameters<ReturnType<typeof client.api.podcasts>['episode']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiPodcastsIdEpisodeEpisodeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['patch']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['patch']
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
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.podcasts>['episode']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api
          .podcasts(params)
          .episode(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiSeriesIdKey(params: Parameters<typeof client.api.series>[0]) {
  return ['api', '/api/series/{id}', params] as const
}

export function useGetApiSeriesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.series>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.series>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.series>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.series>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiSeriesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.series>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.series(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiSeriesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.series>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.series>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.series>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.series>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiSeriesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.series>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.series(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiSeriesIdKey() {
  return ['api', '/api/series/{id}', 'PATCH'] as const
}

export function usePatchApiSeriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.series>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.series>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.series>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.series>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.series>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiSeriesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.series>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.series>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.api.series>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.series>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.series>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.series(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
