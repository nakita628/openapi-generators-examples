import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getEthKey() {
  return ['eth'] as const
}

export function getGetEthV1KeystoresKey() {
  return ['eth', '/eth/v1/keystores'] as const
}

export function useGetEthV1Keystores<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.keystores.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.eth.v1.keystores.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.keystores.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEthV1KeystoresKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.eth.v1.keystores.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.keystores.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1Keystores<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.keystores.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.eth.v1.keystores.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.keystores.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEthV1KeystoresKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.eth.v1.keystores.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.keystores.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEthV1KeystoresKey() {
  return ['eth', '/eth/v1/keystores', 'POST'] as const
}

export function usePostEthV1Keystores<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.keystores.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.eth.v1.keystores.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.eth.v1.keystores.post>[0]
      options?: Parameters<typeof client.eth.v1.keystores.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV1KeystoresKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.eth.v1.keystores.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.eth.v1.keystores.post>[0]
        options?: Parameters<typeof client.eth.v1.keystores.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.eth.v1.keystores.post>[0]
            options?: Parameters<typeof client.eth.v1.keystores.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v1.keystores.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteEthV1KeystoresKey() {
  return ['eth', '/eth/v1/keystores', 'DELETE'] as const
}

export function useDeleteEthV1Keystores<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.keystores.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.eth.v1.keystores.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.eth.v1.keystores.delete>[0]
      options?: Parameters<typeof client.eth.v1.keystores.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEthV1KeystoresKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.eth.v1.keystores.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.eth.v1.keystores.delete>[0]
        options?: Parameters<typeof client.eth.v1.keystores.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.eth.v1.keystores.delete>[0]
            options?: Parameters<typeof client.eth.v1.keystores.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v1.keystores.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEthV1RemotekeysKey() {
  return ['eth', '/eth/v1/remotekeys'] as const
}

export function useGetEthV1Remotekeys<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.remotekeys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.eth.v1.remotekeys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.remotekeys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEthV1RemotekeysKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.eth.v1.remotekeys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.remotekeys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1Remotekeys<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.remotekeys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.eth.v1.remotekeys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.eth.v1.remotekeys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetEthV1RemotekeysKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.eth.v1.remotekeys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.remotekeys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEthV1RemotekeysKey() {
  return ['eth', '/eth/v1/remotekeys', 'POST'] as const
}

export function usePostEthV1Remotekeys<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.remotekeys.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.eth.v1.remotekeys.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.eth.v1.remotekeys.post>[0]
      options?: Parameters<typeof client.eth.v1.remotekeys.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV1RemotekeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.eth.v1.remotekeys.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.eth.v1.remotekeys.post>[0]
        options?: Parameters<typeof client.eth.v1.remotekeys.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.eth.v1.remotekeys.post>[0]
            options?: Parameters<typeof client.eth.v1.remotekeys.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v1.remotekeys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteEthV1RemotekeysKey() {
  return ['eth', '/eth/v1/remotekeys', 'DELETE'] as const
}

export function useDeleteEthV1Remotekeys<
  TError = Exclude<Awaited<ReturnType<typeof client.eth.v1.remotekeys.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.eth.v1.remotekeys.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.eth.v1.remotekeys.delete>[0]
      options?: Parameters<typeof client.eth.v1.remotekeys.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEthV1RemotekeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.eth.v1.remotekeys.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.eth.v1.remotekeys.delete>[0]
        options?: Parameters<typeof client.eth.v1.remotekeys.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.eth.v1.remotekeys.delete>[0]
            options?: Parameters<typeof client.eth.v1.remotekeys.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v1.remotekeys.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEthV1ValidatorPubkeyBuilderConfigKey(
  params: Parameters<typeof client.eth.v1.validator>[0],
) {
  return ['eth', '/eth/v1/validator/{pubkey}/builder_config', params] as const
}

export function useGetEthV1ValidatorPubkeyBuilderConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.validator>['builder_config']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.validator>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['builder_config']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v1.validator>['builder_config']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1ValidatorPubkeyBuilderConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['builder_config']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1
          .validator(params)
          .builder_config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1ValidatorPubkeyBuilderConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.validator>['builder_config']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.validator>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['builder_config']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v1.validator>['builder_config']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1ValidatorPubkeyBuilderConfigKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['builder_config']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1
          .validator(params)
          .builder_config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEthV1ValidatorPubkeyBuilderConfigKey() {
  return ['eth', '/eth/v1/validator/{pubkey}/builder_config', 'POST'] as const
}

export function usePostEthV1ValidatorPubkeyBuilderConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.validator>['builder_config']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.validator>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['builder_config']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eth.v1.validator>['builder_config']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.eth.v1.validator>['builder_config']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV1ValidatorPubkeyBuilderConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['builder_config']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eth.v1.validator>['builder_config']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.eth.v1.validator>['builder_config']['post']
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
              ReturnType<typeof client.eth.v1.validator>['builder_config']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.eth.v1.validator>['builder_config']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v1
          .validator(params)
          .builder_config.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteEthV1ValidatorPubkeyBuilderConfigKey() {
  return ['eth', '/eth/v1/validator/{pubkey}/builder_config', 'DELETE'] as const
}

export function useDeleteEthV1ValidatorPubkeyBuilderConfig<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.validator>['builder_config']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.validator>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['builder_config']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.eth.v1.validator>['builder_config']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.eth.v1.validator>['builder_config']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEthV1ValidatorPubkeyBuilderConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['builder_config']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.eth.v1.validator>['builder_config']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.eth.v1.validator>['builder_config']['delete']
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
              ReturnType<typeof client.eth.v1.validator>['builder_config']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.eth.v1.validator>['builder_config']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v1
          .validator(params)
          .builder_config.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEthV1ValidatorPubkeyFeerecipientKey(
  params: Parameters<typeof client.eth.v1.validator>[0],
) {
  return ['eth', '/eth/v1/validator/{pubkey}/feerecipient', params] as const
}

export function useGetEthV1ValidatorPubkeyFeerecipient<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['feerecipient']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.validator>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['feerecipient']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v1.validator>['feerecipient']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1ValidatorPubkeyFeerecipientKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['feerecipient']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1
          .validator(params)
          .feerecipient.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1ValidatorPubkeyFeerecipient<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['feerecipient']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.validator>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['feerecipient']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v1.validator>['feerecipient']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1ValidatorPubkeyFeerecipientKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['feerecipient']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1
          .validator(params)
          .feerecipient.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEthV1ValidatorPubkeyFeerecipientKey() {
  return ['eth', '/eth/v1/validator/{pubkey}/feerecipient', 'POST'] as const
}

export function usePostEthV1ValidatorPubkeyFeerecipient<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.validator>['feerecipient']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.validator>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['feerecipient']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eth.v1.validator>['feerecipient']['post']>[0]
        options?: Parameters<ReturnType<typeof client.eth.v1.validator>['feerecipient']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV1ValidatorPubkeyFeerecipientKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['feerecipient']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eth.v1.validator>['feerecipient']['post']>[0]
        options?: Parameters<ReturnType<typeof client.eth.v1.validator>['feerecipient']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.eth.v1.validator>['feerecipient']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.eth.v1.validator>['feerecipient']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v1
          .validator(params)
          .feerecipient.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteEthV1ValidatorPubkeyFeerecipientKey() {
  return ['eth', '/eth/v1/validator/{pubkey}/feerecipient', 'DELETE'] as const
}

export function useDeleteEthV1ValidatorPubkeyFeerecipient<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.validator>['feerecipient']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.validator>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['feerecipient']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.eth.v1.validator>['feerecipient']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.eth.v1.validator>['feerecipient']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEthV1ValidatorPubkeyFeerecipientKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['feerecipient']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.eth.v1.validator>['feerecipient']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.eth.v1.validator>['feerecipient']['delete']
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
              ReturnType<typeof client.eth.v1.validator>['feerecipient']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.eth.v1.validator>['feerecipient']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v1
          .validator(params)
          .feerecipient.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEthV1ValidatorPubkeyGasLimitKey(
  params: Parameters<typeof client.eth.v1.validator>[0],
) {
  return ['eth', '/eth/v1/validator/{pubkey}/gas_limit', params] as const
}

export function useGetEthV1ValidatorPubkeyGasLimit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['gas_limit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.validator>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['gas_limit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v1.validator>['gas_limit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1ValidatorPubkeyGasLimitKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['gas_limit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.validator(params).gas_limit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1ValidatorPubkeyGasLimit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['gas_limit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.validator>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['gas_limit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v1.validator>['gas_limit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1ValidatorPubkeyGasLimitKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['gas_limit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.validator(params).gas_limit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEthV1ValidatorPubkeyGasLimitKey() {
  return ['eth', '/eth/v1/validator/{pubkey}/gas_limit', 'POST'] as const
}

export function usePostEthV1ValidatorPubkeyGasLimit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['gas_limit']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.validator>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['gas_limit']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eth.v1.validator>['gas_limit']['post']>[0]
        options?: Parameters<ReturnType<typeof client.eth.v1.validator>['gas_limit']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV1ValidatorPubkeyGasLimitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['gas_limit']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eth.v1.validator>['gas_limit']['post']>[0]
        options?: Parameters<ReturnType<typeof client.eth.v1.validator>['gas_limit']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.eth.v1.validator>['gas_limit']['post']>[0]
            options?: Parameters<ReturnType<typeof client.eth.v1.validator>['gas_limit']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v1
          .validator(params)
          .gas_limit.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteEthV1ValidatorPubkeyGasLimitKey() {
  return ['eth', '/eth/v1/validator/{pubkey}/gas_limit', 'DELETE'] as const
}

export function useDeleteEthV1ValidatorPubkeyGasLimit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['gas_limit']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.validator>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['gas_limit']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.eth.v1.validator>['gas_limit']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.eth.v1.validator>['gas_limit']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEthV1ValidatorPubkeyGasLimitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['gas_limit']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.eth.v1.validator>['gas_limit']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.eth.v1.validator>['gas_limit']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.eth.v1.validator>['gas_limit']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.eth.v1.validator>['gas_limit']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v1
          .validator(params)
          .gas_limit.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEthV1ValidatorPubkeyGraffitiKey(
  params: Parameters<typeof client.eth.v1.validator>[0],
) {
  return ['eth', '/eth/v1/validator/{pubkey}/graffiti', params] as const
}

export function useGetEthV1ValidatorPubkeyGraffiti<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['graffiti']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.validator>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['graffiti']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v1.validator>['graffiti']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1ValidatorPubkeyGraffitiKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['graffiti']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.validator(params).graffiti.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEthV1ValidatorPubkeyGraffiti<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['graffiti']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.validator>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['graffiti']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.eth.v1.validator>['graffiti']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEthV1ValidatorPubkeyGraffitiKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['graffiti']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.eth.v1.validator(params).graffiti.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEthV1ValidatorPubkeyGraffitiKey() {
  return ['eth', '/eth/v1/validator/{pubkey}/graffiti', 'POST'] as const
}

export function usePostEthV1ValidatorPubkeyGraffiti<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['graffiti']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.validator>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['graffiti']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eth.v1.validator>['graffiti']['post']>[0]
        options?: Parameters<ReturnType<typeof client.eth.v1.validator>['graffiti']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV1ValidatorPubkeyGraffitiKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['graffiti']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.eth.v1.validator>['graffiti']['post']>[0]
        options?: Parameters<ReturnType<typeof client.eth.v1.validator>['graffiti']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.eth.v1.validator>['graffiti']['post']>[0]
            options?: Parameters<ReturnType<typeof client.eth.v1.validator>['graffiti']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v1
          .validator(params)
          .graffiti.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteEthV1ValidatorPubkeyGraffitiKey() {
  return ['eth', '/eth/v1/validator/{pubkey}/graffiti', 'DELETE'] as const
}

export function useDeleteEthV1ValidatorPubkeyGraffiti<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['graffiti']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.validator>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['graffiti']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.eth.v1.validator>['graffiti']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.eth.v1.validator>['graffiti']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteEthV1ValidatorPubkeyGraffitiKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['graffiti']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.eth.v1.validator>['graffiti']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.eth.v1.validator>['graffiti']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.eth.v1.validator>['graffiti']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.eth.v1.validator>['graffiti']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v1
          .validator(params)
          .graffiti.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEthV1ValidatorPubkeyVoluntaryExitKey() {
  return ['eth', '/eth/v1/validator/{pubkey}/voluntary_exit', 'POST'] as const
}

export function usePostEthV1ValidatorPubkeyVoluntaryExit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.eth.v1.validator>['voluntary_exit']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.eth.v1.validator>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['voluntary_exit']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.eth.v1.validator>['voluntary_exit']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.eth.v1.validator>['voluntary_exit']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEthV1ValidatorPubkeyVoluntaryExitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.eth.v1.validator>['voluntary_exit']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.eth.v1.validator>['voluntary_exit']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.eth.v1.validator>['voluntary_exit']['post']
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
              ReturnType<typeof client.eth.v1.validator>['voluntary_exit']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.eth.v1.validator>['voluntary_exit']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.eth.v1
          .validator(params)
          .voluntary_exit.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
