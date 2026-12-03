import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getOcsKey() {
  return ['ocs'] as const
}

export function getGetOcsV2PhpAppsSharingApiV1RecipientsKey(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['recipients']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/apps/sharing/api/v1/recipients', keyArgs] as const
}

export function useGetOcsV2PhpAppsSharingApiV1Recipients<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['recipients']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['recipients']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['recipients']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSharingApiV1RecipientsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['recipients']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.sharing.api.v1.recipients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSharingApiV1Recipients<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['recipients']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['recipients']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['recipients']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSharingApiV1RecipientsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['recipients']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.sharing.api.v1.recipients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSharingApiV1SecretKey() {
  return ['ocs', '/ocs/v2.php/apps/sharing/api/v1/secret'] as const
}

export function useGetOcsV2PhpAppsSharingApiV1Secret<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['secret']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['secret']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['secret']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSharingApiV1SecretKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['secret']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.sharing.api.v1.secret.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSharingApiV1Secret<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['secret']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['secret']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['secret']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSharingApiV1SecretKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['secret']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.sharing.api.v1.secret.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSharingApiV1ShareKey() {
  return ['ocs', '/ocs/v2.php/apps/sharing/api/v1/share', 'POST'] as const
}

export function usePostOcsV2PhpAppsSharingApiV1Share<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSharingApiV1ShareKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']['post']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']['post']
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
              (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.sharing.api.v1.share.post(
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

export function getPutOcsV2PhpAppsSharingApiV1ShareIdStateKey() {
  return ['ocs', '/ocs/v2.php/apps/sharing/api/v1/share/{id}/state', 'PUT'] as const
}

export function usePutOcsV2PhpAppsSharingApiV1ShareIdState<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
        >['state']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
            >['state']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['state']['put']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['state']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpAppsSharingApiV1ShareIdStateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
            >['state']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['state']['put']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['state']['put']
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
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
              >['state']['put']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
              >['state']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.sharing.api.v1
          .share(params)
          .state.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOcsV2PhpAppsSharingApiV1ShareIdUserStatusKey() {
  return ['ocs', '/ocs/v2.php/apps/sharing/api/v1/share/{id}/user-status', 'PUT'] as const
}

export function usePutOcsV2PhpAppsSharingApiV1ShareIdUserStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
        >['user-status']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
            >['user-status']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['user-status']['put']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['user-status']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpAppsSharingApiV1ShareIdUserStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
            >['user-status']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['user-status']['put']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['user-status']['put']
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
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
              >['user-status']['put']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
              >['user-status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.sharing.api.v1
          .share(params)
          ['user-status'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSharingApiV1ShareIdSourceKey() {
  return ['ocs', '/ocs/v2.php/apps/sharing/api/v1/share/{id}/source', 'POST'] as const
}

export function usePostOcsV2PhpAppsSharingApiV1ShareIdSource<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
        >['source']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
            >['source']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['source']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['source']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSharingApiV1ShareIdSourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
            >['source']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['source']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['source']['post']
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
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
              >['source']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
              >['source']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.sharing.api.v1
          .share(params)
          .source.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSharingApiV1ShareIdSourceKey() {
  return ['ocs', '/ocs/v2.php/apps/sharing/api/v1/share/{id}/source', 'DELETE'] as const
}

export function useDeleteOcsV2PhpAppsSharingApiV1ShareIdSource<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
        >['source']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
            >['source']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['source']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['source']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSharingApiV1ShareIdSourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
            >['source']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['source']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['source']['delete']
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
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
              >['source']['delete']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
              >['source']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.sharing.api.v1
          .share(params)
          .source.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSharingApiV1ShareIdRecipientKey() {
  return ['ocs', '/ocs/v2.php/apps/sharing/api/v1/share/{id}/recipient', 'POST'] as const
}

export function usePostOcsV2PhpAppsSharingApiV1ShareIdRecipient<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
        >['recipient']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
            >['recipient']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['recipient']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['recipient']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSharingApiV1ShareIdRecipientKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
            >['recipient']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['recipient']['post']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['recipient']['post']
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
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
              >['recipient']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
              >['recipient']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.sharing.api.v1
          .share(params)
          .recipient.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSharingApiV1ShareIdRecipientKey() {
  return ['ocs', '/ocs/v2.php/apps/sharing/api/v1/share/{id}/recipient', 'DELETE'] as const
}

export function useDeleteOcsV2PhpAppsSharingApiV1ShareIdRecipient<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
        >['recipient']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
            >['recipient']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['recipient']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['recipient']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSharingApiV1ShareIdRecipientKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
            >['recipient']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['recipient']['delete']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['recipient']['delete']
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
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
              >['recipient']['delete']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
              >['recipient']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.sharing.api.v1
          .share(params)
          .recipient.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOcsV2PhpAppsSharingApiV1ShareIdRecipientSecretKey() {
  return ['ocs', '/ocs/v2.php/apps/sharing/api/v1/share/{id}/recipient/secret', 'PUT'] as const
}

export function usePutOcsV2PhpAppsSharingApiV1ShareIdRecipientSecret<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
        >['recipient']['secret']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
            >['recipient']['secret']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['recipient']['secret']['put']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['recipient']['secret']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpAppsSharingApiV1ShareIdRecipientSecretKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
            >['recipient']['secret']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['recipient']['secret']['put']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['recipient']['secret']['put']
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
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
              >['recipient']['secret']['put']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
              >['recipient']['secret']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.sharing.api.v1
          .share(params)
          .recipient.secret.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOcsV2PhpAppsSharingApiV1ShareIdPropertyKey() {
  return ['ocs', '/ocs/v2.php/apps/sharing/api/v1/share/{id}/property', 'PUT'] as const
}

export function usePutOcsV2PhpAppsSharingApiV1ShareIdProperty<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
        >['property']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
            >['property']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['property']['put']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['property']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpAppsSharingApiV1ShareIdPropertyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
            >['property']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['property']['put']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['property']['put']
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
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
              >['property']['put']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
              >['property']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.sharing.api.v1
          .share(params)
          .property.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOcsV2PhpAppsSharingApiV1ShareIdPermissionKey() {
  return ['ocs', '/ocs/v2.php/apps/sharing/api/v1/share/{id}/permission', 'PUT'] as const
}

export function usePutOcsV2PhpAppsSharingApiV1ShareIdPermission<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
        >['permission']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
            >['permission']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['permission']['put']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['permission']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpAppsSharingApiV1ShareIdPermissionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
            >['permission']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['permission']['put']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['permission']['put']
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
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
              >['permission']['put']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
              >['permission']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.sharing.api.v1
          .share(params)
          .permission.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOcsV2PhpAppsSharingApiV1ShareIdRecipientPermissionKey() {
  return ['ocs', '/ocs/v2.php/apps/sharing/api/v1/share/{id}/recipient/permission', 'PUT'] as const
}

export function usePutOcsV2PhpAppsSharingApiV1ShareIdRecipientPermission<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
        >['recipient']['permission']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
            >['recipient']['permission']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['recipient']['permission']['put']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['recipient']['permission']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpAppsSharingApiV1ShareIdRecipientPermissionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
            >['recipient']['permission']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['recipient']['permission']['put']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['recipient']['permission']['put']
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
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
              >['recipient']['permission']['put']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
              >['recipient']['permission']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.sharing.api.v1
          .share(params)
          .recipient.permission.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOcsV2PhpAppsSharingApiV1ShareIdPermissionPresetKey() {
  return ['ocs', '/ocs/v2.php/apps/sharing/api/v1/share/{id}/permission/preset', 'PUT'] as const
}

export function usePutOcsV2PhpAppsSharingApiV1ShareIdPermissionPreset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
        >['permission']['preset']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
            >['permission']['preset']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['permission']['preset']['put']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['permission']['preset']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpAppsSharingApiV1ShareIdPermissionPresetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
            >['permission']['preset']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['permission']['preset']['put']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['permission']['preset']['put']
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
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
              >['permission']['preset']['put']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
              >['permission']['preset']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.sharing.api.v1
          .share(params)
          .permission.preset.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsSharingApiV1ShareIdKey() {
  return ['ocs', '/ocs/v2.php/apps/sharing/api/v1/share/{id}', 'POST'] as const
}

export function usePostOcsV2PhpAppsSharingApiV1ShareId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']>['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']>['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsSharingApiV1ShareIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']>['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']>['post']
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
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.sharing.api.v1
          .share(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsSharingApiV1ShareIdKey() {
  return ['ocs', '/ocs/v2.php/apps/sharing/api/v1/share/{id}', 'DELETE'] as const
}

export function useDeleteOcsV2PhpAppsSharingApiV1ShareId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsSharingApiV1ShareIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
          >['delete']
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
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['share']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.sharing.api.v1
          .share(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsSharingApiV1SharesKey(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['shares']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/apps/sharing/api/v1/shares', keyArgs] as const
}

export function useGetOcsV2PhpAppsSharingApiV1Shares<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['shares']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['shares']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['shares']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSharingApiV1SharesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['shares']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.sharing.api.v1.shares.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsSharingApiV1Shares<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['shares']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['shares']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['shares']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsSharingApiV1SharesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['sharing']['api']['v1']['shares']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.sharing.api.v1.shares.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
