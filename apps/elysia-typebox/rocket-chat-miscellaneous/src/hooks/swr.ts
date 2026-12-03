import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getAvatarKey() {
  return ['avatar'] as const
}

export function getGetApiV1EmailInboxListKey(
  options: Parameters<(typeof client.api.v1)['email-inbox.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/email-inbox.list', keyArgs] as const
}

export function useGetApiV1EmailInboxList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['email-inbox.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['email-inbox.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['email-inbox.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmailInboxListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['email-inbox.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['email-inbox.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1EmailInboxList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['email-inbox.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['email-inbox.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['email-inbox.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmailInboxListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['email-inbox.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['email-inbox.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1EmailInboxKey() {
  return ['api', '/api/v1/email-inbox', 'POST'] as const
}

export function usePostApiV1EmailInbox<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['email-inbox']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['email-inbox']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['email-inbox']['post']>[0]
      options: Parameters<(typeof client.api.v1)['email-inbox']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1EmailInboxKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['email-inbox']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['email-inbox']['post']>[0]
        options: Parameters<(typeof client.api.v1)['email-inbox']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1)['email-inbox']['post']>[0]
            options: Parameters<(typeof client.api.v1)['email-inbox']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['email-inbox'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1EmailInboxIdKey(
  params: Parameters<(typeof client.api.v1)['email-inbox']>[0],
) {
  return ['api', '/api/v1/email-inbox/{_id}', params] as const
}

export function useGetApiV1EmailInboxId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['email-inbox']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['email-inbox']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['email-inbox']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api.v1)['email-inbox']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmailInboxIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['email-inbox']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['email-inbox'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1EmailInboxId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['email-inbox']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['email-inbox']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['email-inbox']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client.api.v1)['email-inbox']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmailInboxIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['email-inbox']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['email-inbox'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1EmailInboxIdKey() {
  return ['api', '/api/v1/email-inbox/{_id}', 'DELETE'] as const
}

export function useDeleteApiV1EmailInboxId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['email-inbox']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['email-inbox']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['email-inbox']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api.v1)['email-inbox']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.api.v1)['email-inbox']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1EmailInboxIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['email-inbox']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api.v1)['email-inbox']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.api.v1)['email-inbox']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api.v1)['email-inbox']>['delete']>[0]
            options: Parameters<ReturnType<(typeof client.api.v1)['email-inbox']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['email-inbox'](params).delete(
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

export function getGetApiV1EmailInboxSearchKey(
  options: Parameters<(typeof client.api.v1)['email-inbox.search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/email-inbox.search', keyArgs] as const
}

export function useGetApiV1EmailInboxSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['email-inbox.search']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['email-inbox.search']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['email-inbox.search']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmailInboxSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['email-inbox.search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['email-inbox.search'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1EmailInboxSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['email-inbox.search']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['email-inbox.search']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['email-inbox.search']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmailInboxSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['email-inbox.search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['email-inbox.search'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1EmailInboxSendTestIdKey() {
  return ['api', '/api/v1/email-inbox.send-test/{_id}', 'POST'] as const
}

export function usePostApiV1EmailInboxSendTestId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1)['email-inbox.send-test']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['email-inbox.send-test']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['email-inbox.send-test']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api.v1)['email-inbox.send-test']>['post']>[0]
        options: Parameters<ReturnType<(typeof client.api.v1)['email-inbox.send-test']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1EmailInboxSendTestIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['email-inbox.send-test']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api.v1)['email-inbox.send-test']>['post']>[0]
        options: Parameters<ReturnType<(typeof client.api.v1)['email-inbox.send-test']>['post']>[1]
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
              ReturnType<(typeof client.api.v1)['email-inbox.send-test']>['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.api.v1)['email-inbox.send-test']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['email-inbox.send-test'](params).post(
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

export function getGetApiV1ShieldSvgKey(
  options: Parameters<(typeof client.api.v1)['shield.svg']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/shield.svg', keyArgs] as const
}

export function useGetApiV1ShieldSvg<
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['shield.svg']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['shield.svg']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['shield.svg']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ShieldSvgKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['shield.svg']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['shield.svg'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ShieldSvg<
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['shield.svg']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['shield.svg']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['shield.svg']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ShieldSvgKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['shield.svg']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['shield.svg'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1SpotlightKey(
  options: Parameters<typeof client.api.v1.spotlight.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/spotlight', keyArgs] as const
}

export function useGetApiV1Spotlight<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.spotlight.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.spotlight.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.spotlight.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SpotlightKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.spotlight.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.spotlight.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Spotlight<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.spotlight.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.spotlight.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.spotlight.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SpotlightKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.spotlight.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.spotlight.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1SmtpCheckKey() {
  return ['api', '/api/v1/smtp.check'] as const
}

export function useGetApiV1SmtpCheck<
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['smtp.check']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['smtp.check']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['smtp.check']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1SmtpCheckKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['smtp.check']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['smtp.check'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SmtpCheck<
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['smtp.check']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['smtp.check']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['smtp.check']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1SmtpCheckKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['smtp.check']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['smtp.check'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1FingerprintKey() {
  return ['api', '/api/v1/fingerprint', 'POST'] as const
}

export function usePostApiV1Fingerprint<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.fingerprint.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.fingerprint.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.fingerprint.post>[0]
      options: Parameters<typeof client.api.v1.fingerprint.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1FingerprintKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.fingerprint.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.fingerprint.post>[0]
        options: Parameters<typeof client.api.v1.fingerprint.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.fingerprint.post>[0]
            options: Parameters<typeof client.api.v1.fingerprint.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.fingerprint.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1LicensesInfoKey() {
  return ['api', '/api/v1/licenses.info'] as const
}

export function useGetApiV1LicensesInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['licenses.info']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['licenses.info']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['licenses.info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1LicensesInfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['licenses.info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['licenses.info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LicensesInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['licenses.info']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['licenses.info']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['licenses.info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1LicensesInfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['licenses.info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['licenses.info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1LicensesAddKey() {
  return ['api', '/api/v1/licenses.add', 'POST'] as const
}

export function usePostApiV1LicensesAdd<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['licenses.add']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['licenses.add']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['licenses.add']['post']>[0]
      options: Parameters<(typeof client.api.v1)['licenses.add']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LicensesAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['licenses.add']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['licenses.add']['post']>[0]
        options: Parameters<(typeof client.api.v1)['licenses.add']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1)['licenses.add']['post']>[0]
            options: Parameters<(typeof client.api.v1)['licenses.add']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['licenses.add'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1LicensesValidateKey() {
  return ['api', '/api/v1/licenses.validate', 'POST'] as const
}

export function usePostApiV1LicensesValidate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['licenses.validate']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['licenses.validate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['licenses.validate']['post']>[0]
      options: Parameters<(typeof client.api.v1)['licenses.validate']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LicensesValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['licenses.validate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['licenses.validate']['post']>[0]
        options: Parameters<(typeof client.api.v1)['licenses.validate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1)['licenses.validate']['post']>[0]
            options: Parameters<(typeof client.api.v1)['licenses.validate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['licenses.validate'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1LicensesMaxActiveUsersKey() {
  return ['api', '/api/v1/licenses.maxActiveUsers'] as const
}

export function useGetApiV1LicensesMaxActiveUsers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['licenses.maxActiveUsers']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['licenses.maxActiveUsers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['licenses.maxActiveUsers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LicensesMaxActiveUsersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['licenses.maxActiveUsers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['licenses.maxActiveUsers'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LicensesMaxActiveUsers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['licenses.maxActiveUsers']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['licenses.maxActiveUsers']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['licenses.maxActiveUsers']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LicensesMaxActiveUsersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['licenses.maxActiveUsers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['licenses.maxActiveUsers'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1CommandsGetKey(
  options: Parameters<(typeof client.api.v1)['commands.get']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/commands.get', keyArgs] as const
}

export function useGetApiV1CommandsGet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['commands.get']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['commands.get']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['commands.get']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CommandsGetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['commands.get']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['commands.get'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CommandsGet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['commands.get']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['commands.get']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['commands.get']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CommandsGetKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['commands.get']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['commands.get'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1CommandsListKey(
  options: Parameters<(typeof client.api.v1)['commands.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/commands.list', keyArgs] as const
}

export function useGetApiV1CommandsList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['commands.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['commands.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['commands.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CommandsListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['commands.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['commands.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CommandsList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['commands.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['commands.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['commands.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CommandsListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['commands.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['commands.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1CommandsPreviewKey(
  options: Parameters<(typeof client.api.v1)['commands.preview']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/commands.preview', keyArgs] as const
}

export function useGetApiV1CommandsPreview<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['commands.preview']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['commands.preview']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['commands.preview']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CommandsPreviewKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['commands.preview']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['commands.preview'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CommandsPreview<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['commands.preview']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['commands.preview']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['commands.preview']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CommandsPreviewKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['commands.preview']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['commands.preview'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1CommandsPreviewKey() {
  return ['api', '/api/v1/commands.preview', 'POST'] as const
}

export function usePostApiV1CommandsPreview<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['commands.preview']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['commands.preview']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['commands.preview']['post']>[0]
      options: Parameters<(typeof client.api.v1)['commands.preview']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CommandsPreviewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['commands.preview']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['commands.preview']['post']>[0]
        options: Parameters<(typeof client.api.v1)['commands.preview']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1)['commands.preview']['post']>[0]
            options: Parameters<(typeof client.api.v1)['commands.preview']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['commands.preview'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1CommandsRunKey() {
  return ['api', '/api/v1/commands.run', 'POST'] as const
}

export function usePostApiV1CommandsRun<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['commands.run']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['commands.run']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['commands.run']['post']>[0]
      options: Parameters<(typeof client.api.v1)['commands.run']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CommandsRunKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['commands.run']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['commands.run']['post']>[0]
        options: Parameters<(typeof client.api.v1)['commands.run']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1)['commands.run']['post']>[0]
            options: Parameters<(typeof client.api.v1)['commands.run']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['commands.run'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1MailerKey() {
  return ['api', '/api/v1/mailer', 'POST'] as const
}

export function usePostApiV1Mailer<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.mailer.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.mailer.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.mailer.post>[0]
      options: Parameters<typeof client.api.v1.mailer.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1MailerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.mailer.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.mailer.post>[0]
        options: Parameters<typeof client.api.v1.mailer.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.mailer.post>[0]
            options: Parameters<typeof client.api.v1.mailer.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.mailer.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1MailerUnsubscribeKey() {
  return ['api', '/api/v1/mailer.unsubscribe', 'POST'] as const
}

export function usePostApiV1MailerUnsubscribe<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['mailer.unsubscribe']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['mailer.unsubscribe']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['mailer.unsubscribe']['post']>[0]
      options: Parameters<(typeof client.api.v1)['mailer.unsubscribe']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1MailerUnsubscribeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['mailer.unsubscribe']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['mailer.unsubscribe']['post']>[0]
        options: Parameters<(typeof client.api.v1)['mailer.unsubscribe']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1)['mailer.unsubscribe']['post']>[0]
            options: Parameters<(typeof client.api.v1)['mailer.unsubscribe']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['mailer.unsubscribe'].post(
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

export function getGetApiV1CalendarEventsListKey(
  options: Parameters<(typeof client.api.v1)['calendar-events.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/calendar-events.list', keyArgs] as const
}

export function useGetApiV1CalendarEventsList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['calendar-events.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['calendar-events.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['calendar-events.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CalendarEventsListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['calendar-events.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['calendar-events.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CalendarEventsList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['calendar-events.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['calendar-events.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['calendar-events.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CalendarEventsListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['calendar-events.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['calendar-events.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1CalendarEventsInfoKey(
  options: Parameters<(typeof client.api.v1)['calendar-events.info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/calendar-events.info', keyArgs] as const
}

export function useGetApiV1CalendarEventsInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['calendar-events.info']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['calendar-events.info']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['calendar-events.info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CalendarEventsInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['calendar-events.info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['calendar-events.info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CalendarEventsInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['calendar-events.info']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['calendar-events.info']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['calendar-events.info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CalendarEventsInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['calendar-events.info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['calendar-events.info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1CalendarEventsCreateKey() {
  return ['api', '/api/v1/calendar-events.create', 'POST'] as const
}

export function usePostApiV1CalendarEventsCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['calendar-events.create']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['calendar-events.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['calendar-events.create']['post']>[0]
      options: Parameters<(typeof client.api.v1)['calendar-events.create']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CalendarEventsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['calendar-events.create']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['calendar-events.create']['post']>[0]
        options: Parameters<(typeof client.api.v1)['calendar-events.create']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1)['calendar-events.create']['post']>[0]
            options: Parameters<(typeof client.api.v1)['calendar-events.create']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['calendar-events.create'].post(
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

export function getPostApiV1CalendarEventsUpdateKey() {
  return ['api', '/api/v1/calendar-events.update', 'POST'] as const
}

export function usePostApiV1CalendarEventsUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['calendar-events.update']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['calendar-events.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['calendar-events.update']['post']>[0]
      options: Parameters<(typeof client.api.v1)['calendar-events.update']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CalendarEventsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['calendar-events.update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['calendar-events.update']['post']>[0]
        options: Parameters<(typeof client.api.v1)['calendar-events.update']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1)['calendar-events.update']['post']>[0]
            options: Parameters<(typeof client.api.v1)['calendar-events.update']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['calendar-events.update'].post(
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

export function getPostApiV1CalendarEventsDeleteKey() {
  return ['api', '/api/v1/calendar-events.delete', 'POST'] as const
}

export function usePostApiV1CalendarEventsDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['calendar-events.delete']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['calendar-events.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['calendar-events.delete']['post']>[0]
      options: Parameters<(typeof client.api.v1)['calendar-events.delete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CalendarEventsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['calendar-events.delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['calendar-events.delete']['post']>[0]
        options: Parameters<(typeof client.api.v1)['calendar-events.delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1)['calendar-events.delete']['post']>[0]
            options: Parameters<(typeof client.api.v1)['calendar-events.delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['calendar-events.delete'].post(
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

export function getPostApiV1CalendarEventsImportKey() {
  return ['api', '/api/v1/calendar-events.import', 'POST'] as const
}

export function usePostApiV1CalendarEventsImport<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['calendar-events.import']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['calendar-events.import']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['calendar-events.import']['post']>[0]
      options: Parameters<(typeof client.api.v1)['calendar-events.import']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CalendarEventsImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['calendar-events.import']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['calendar-events.import']['post']>[0]
        options: Parameters<(typeof client.api.v1)['calendar-events.import']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1)['calendar-events.import']['post']>[0]
            options: Parameters<(typeof client.api.v1)['calendar-events.import']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['calendar-events.import'].post(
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

export function getPostApiV1ExchangeTestConnectionKey() {
  return ['api', '/api/v1/exchange.testConnection', 'POST'] as const
}

export function usePostApiV1ExchangeTestConnection<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['exchange.testConnection']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['exchange.testConnection']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.api.v1)['exchange.testConnection']['post']>[0]
      options: Parameters<(typeof client.api.v1)['exchange.testConnection']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ExchangeTestConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['exchange.testConnection']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.api.v1)['exchange.testConnection']['post']>[0]
        options: Parameters<(typeof client.api.v1)['exchange.testConnection']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.api.v1)['exchange.testConnection']['post']>[0]
            options: Parameters<(typeof client.api.v1)['exchange.testConnection']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['exchange.testConnection'].post(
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

export function getPostApiV1ExchangeSyncMyCalendarKey() {
  return ['api', '/api/v1/exchange.syncMyCalendar', 'POST'] as const
}

export function usePostApiV1ExchangeSyncMyCalendar<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['exchange.syncMyCalendar']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['exchange.syncMyCalendar']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.api.v1)['exchange.syncMyCalendar']['post']>[0]
      options: Parameters<(typeof client.api.v1)['exchange.syncMyCalendar']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ExchangeSyncMyCalendarKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['exchange.syncMyCalendar']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.api.v1)['exchange.syncMyCalendar']['post']>[0]
        options: Parameters<(typeof client.api.v1)['exchange.syncMyCalendar']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.api.v1)['exchange.syncMyCalendar']['post']>[0]
            options: Parameters<(typeof client.api.v1)['exchange.syncMyCalendar']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['exchange.syncMyCalendar'].post(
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

export function getPostApiV1ExchangeSyncMyContactsKey() {
  return ['api', '/api/v1/exchange.syncMyContacts', 'POST'] as const
}

export function usePostApiV1ExchangeSyncMyContacts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['exchange.syncMyContacts']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['exchange.syncMyContacts']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.api.v1)['exchange.syncMyContacts']['post']>[0]
      options: Parameters<(typeof client.api.v1)['exchange.syncMyContacts']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ExchangeSyncMyContactsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['exchange.syncMyContacts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.api.v1)['exchange.syncMyContacts']['post']>[0]
        options: Parameters<(typeof client.api.v1)['exchange.syncMyContacts']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.api.v1)['exchange.syncMyContacts']['post']>[0]
            options: Parameters<(typeof client.api.v1)['exchange.syncMyContacts']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['exchange.syncMyContacts'].post(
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

export function getGetApiV1ContactsListKey(
  options: Parameters<(typeof client.api.v1)['contacts.list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/contacts.list', keyArgs] as const
}

export function useGetApiV1ContactsList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['contacts.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['contacts.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['contacts.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ContactsListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['contacts.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['contacts.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ContactsList<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['contacts.list']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['contacts.list']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['contacts.list']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ContactsListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['contacts.list']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['contacts.list'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ContactsInfoKey(
  options: Parameters<(typeof client.api.v1)['contacts.info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/contacts.info', keyArgs] as const
}

export function useGetApiV1ContactsInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['contacts.info']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['contacts.info']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['contacts.info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ContactsInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['contacts.info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['contacts.info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ContactsInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['contacts.info']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['contacts.info']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.v1)['contacts.info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ContactsInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['contacts.info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['contacts.info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ContactsCreateKey() {
  return ['api', '/api/v1/contacts.create', 'POST'] as const
}

export function usePostApiV1ContactsCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['contacts.create']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['contacts.create']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['contacts.create']['post']>[0]
      options: Parameters<(typeof client.api.v1)['contacts.create']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ContactsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['contacts.create']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['contacts.create']['post']>[0]
        options: Parameters<(typeof client.api.v1)['contacts.create']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1)['contacts.create']['post']>[0]
            options: Parameters<(typeof client.api.v1)['contacts.create']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['contacts.create'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ContactsUpdateKey() {
  return ['api', '/api/v1/contacts.update', 'POST'] as const
}

export function usePostApiV1ContactsUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['contacts.update']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['contacts.update']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['contacts.update']['post']>[0]
      options: Parameters<(typeof client.api.v1)['contacts.update']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ContactsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['contacts.update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['contacts.update']['post']>[0]
        options: Parameters<(typeof client.api.v1)['contacts.update']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1)['contacts.update']['post']>[0]
            options: Parameters<(typeof client.api.v1)['contacts.update']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['contacts.update'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ContactsDeleteKey() {
  return ['api', '/api/v1/contacts.delete', 'POST'] as const
}

export function usePostApiV1ContactsDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['contacts.delete']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['contacts.delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['contacts.delete']['post']>[0]
      options: Parameters<(typeof client.api.v1)['contacts.delete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ContactsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['contacts.delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['contacts.delete']['post']>[0]
        options: Parameters<(typeof client.api.v1)['contacts.delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1)['contacts.delete']['post']>[0]
            options: Parameters<(typeof client.api.v1)['contacts.delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['contacts.delete'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ContactsFavoriteKey() {
  return ['api', '/api/v1/contacts.favorite', 'POST'] as const
}

export function usePostApiV1ContactsFavorite<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['contacts.favorite']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['contacts.favorite']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['contacts.favorite']['post']>[0]
      options: Parameters<(typeof client.api.v1)['contacts.favorite']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ContactsFavoriteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['contacts.favorite']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['contacts.favorite']['post']>[0]
        options: Parameters<(typeof client.api.v1)['contacts.favorite']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1)['contacts.favorite']['post']>[0]
            options: Parameters<(typeof client.api.v1)['contacts.favorite']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['contacts.favorite'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAvatarContactContactIdKey(
  params: Parameters<typeof client.avatar.contact>[0],
  options?: Parameters<ReturnType<typeof client.avatar.contact>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['avatar', '/avatar/contact/{contactId}', params, keyArgs] as const
}

export function useGetAvatarContactContactId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.avatar.contact>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.avatar.contact>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.avatar.contact>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.avatar.contact>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAvatarContactContactIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.avatar.contact>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.avatar.contact(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAvatarContactContactId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.avatar.contact>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.avatar.contact>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.avatar.contact>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.avatar.contact>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAvatarContactContactIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.avatar.contact>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.avatar.contact(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiAppsPublicAppIdIncomingKey() {
  return ['api', '/api/apps/public/{app-id}/incoming', 'POST'] as const
}

export function usePostApiAppsPublicAppIdIncoming<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.apps.public>['incoming']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.apps.public>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.apps.public>['incoming']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.apps.public>['incoming']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.apps.public>['incoming']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAppsPublicAppIdIncomingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.apps.public>['incoming']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.apps.public>['incoming']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.apps.public>['incoming']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.apps.public>['incoming']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.apps.public>['incoming']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.apps
          .public(params)
          .incoming.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1VideoConferenceJitsiUpdateTimeoutKey() {
  return ['api', '/api/v1/video-conference/jitsi.update-timeout', 'POST'] as const
}

export function usePostApiV1VideoConferenceJitsiUpdateTimeout<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1)['video-conference']['jitsi.update-timeout']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.v1)['video-conference']['jitsi.update-timeout']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.api.v1)['video-conference']['jitsi.update-timeout']['post']
      >[0]
      options: Parameters<
        (typeof client.api.v1)['video-conference']['jitsi.update-timeout']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VideoConferenceJitsiUpdateTimeoutKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.api.v1)['video-conference']['jitsi.update-timeout']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.api.v1)['video-conference']['jitsi.update-timeout']['post']
        >[0]
        options: Parameters<
          (typeof client.api.v1)['video-conference']['jitsi.update-timeout']['post']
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
              (typeof client.api.v1)['video-conference']['jitsi.update-timeout']['post']
            >[0]
            options: Parameters<
              (typeof client.api.v1)['video-conference']['jitsi.update-timeout']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['video-conference'][
          'jitsi.update-timeout'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiAppsPublicAppIdTemplateMessageKey() {
  return ['api', '/api/apps/public/{appId}/templateMessage', 'POST'] as const
}

export function usePostApiAppsPublicAppIdTemplateMessage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.apps.public>['templateMessage']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.apps.public>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.apps.public>['templateMessage']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.apps.public>['templateMessage']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.apps.public>['templateMessage']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiAppsPublicAppIdTemplateMessageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.apps.public>['templateMessage']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.apps.public>['templateMessage']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.apps.public>['templateMessage']['post']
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
              ReturnType<typeof client.api.apps.public>['templateMessage']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.apps.public>['templateMessage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.apps
          .public(params)
          .templateMessage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
