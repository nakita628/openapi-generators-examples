import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApplyYaraRulesKey() {
  return ['apply-yara-rules'] as const
}

export function getCleanKey() {
  return ['clean'] as const
}

export function getEmulationOutputKey() {
  return ['emulation-output'] as const
}

export function getGeneratePartialYaraRulesKey() {
  return ['generate-partial-yara-rules'] as const
}

export function getUnpackKey() {
  return ['unpack'] as const
}

export function getPostApplyYaraRulesKey() {
  return ['apply-yara-rules', '/apply-yara-rules', 'POST'] as const
}

export function usePostApplyYaraRules<
  TError = Exclude<Awaited<ReturnType<(typeof client)['apply-yara-rules']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['apply-yara-rules']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['apply-yara-rules']['post']>[0]
      options?: Parameters<(typeof client)['apply-yara-rules']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApplyYaraRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['apply-yara-rules']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['apply-yara-rules']['post']>[0]
        options?: Parameters<(typeof client)['apply-yara-rules']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['apply-yara-rules']['post']>[0]
            options?: Parameters<(typeof client)['apply-yara-rules']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['apply-yara-rules'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getHeadCleanKey() {
  return ['clean', '/clean'] as const
}

export function useHeadClean<
  TError = Exclude<Awaited<ReturnType<typeof client.clean.head>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.clean.head>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.clean.head>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getHeadCleanKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.clean.head>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.clean.head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadClean<
  TError = Exclude<Awaited<ReturnType<typeof client.clean.head>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.clean.head>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.clean.head>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getHeadCleanKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.clean.head>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.clean.head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEmulationOutputKey() {
  return ['emulation-output', '/emulation-output', 'POST'] as const
}

export function usePostEmulationOutput<
  TError = Exclude<Awaited<ReturnType<(typeof client)['emulation-output']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['emulation-output']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['emulation-output']['post']>[0]
      options?: Parameters<(typeof client)['emulation-output']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEmulationOutputKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['emulation-output']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['emulation-output']['post']>[0]
        options?: Parameters<(typeof client)['emulation-output']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['emulation-output']['post']>[0]
            options?: Parameters<(typeof client)['emulation-output']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['emulation-output'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGeneratePartialYaraRulesKey() {
  return ['generate-partial-yara-rules', '/generate-partial-yara-rules', 'POST'] as const
}

export function usePostGeneratePartialYaraRules<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['generate-partial-yara-rules']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['generate-partial-yara-rules']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['generate-partial-yara-rules']['post']>[0]
      options?: Parameters<(typeof client)['generate-partial-yara-rules']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGeneratePartialYaraRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['generate-partial-yara-rules']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['generate-partial-yara-rules']['post']>[0]
        options?: Parameters<(typeof client)['generate-partial-yara-rules']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['generate-partial-yara-rules']['post']>[0]
            options?: Parameters<(typeof client)['generate-partial-yara-rules']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['generate-partial-yara-rules'].post(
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

export function getPostUnpackKey() {
  return ['unpack', '/unpack', 'POST'] as const
}

export function usePostUnpack<
  TError = Exclude<Awaited<ReturnType<typeof client.unpack.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.unpack.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.unpack.post>[0]
      options?: Parameters<typeof client.unpack.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUnpackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.unpack.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.unpack.post>[0]
        options?: Parameters<typeof client.unpack.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.unpack.post>[0]
            options?: Parameters<typeof client.unpack.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.unpack.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
