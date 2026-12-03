import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getDetectKey() {
  return ['detect'] as const
}

export function getFrontendKey() {
  return ['frontend'] as const
}

export function getLanguagesKey() {
  return ['languages'] as const
}

export function getSuggestKey() {
  return ['suggest'] as const
}

export function getTranslateKey() {
  return ['translate'] as const
}

export function getTranslateFileKey() {
  return ['translate_file'] as const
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

export function getGetFrontendSettingsKey() {
  return ['frontend', '/frontend/settings'] as const
}

export function useGetFrontendSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.frontend.settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.frontend.settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.frontend.settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFrontendSettingsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.frontend.settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.frontend.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFrontendSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.frontend.settings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.frontend.settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.frontend.settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetFrontendSettingsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.frontend.settings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.frontend.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLanguagesKey() {
  return ['languages', '/languages'] as const
}

export function useGetLanguages<
  TError = Exclude<Awaited<ReturnType<typeof client.languages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.languages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLanguagesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.languages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLanguages<
  TError = Exclude<Awaited<ReturnType<typeof client.languages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.languages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLanguagesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.languages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSuggestKey() {
  return ['suggest', '/suggest', 'POST'] as const
}

export function usePostSuggest<
  TError = Exclude<Awaited<ReturnType<typeof client.suggest.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.suggest.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.suggest.post>[0]
      options?: Parameters<typeof client.suggest.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSuggestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.suggest.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.suggest.post>[0]
        options?: Parameters<typeof client.suggest.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.suggest.post>[0]
            options?: Parameters<typeof client.suggest.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.suggest.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTranslateKey() {
  return ['translate', '/translate', 'POST'] as const
}

export function usePostTranslate<
  TError = Exclude<Awaited<ReturnType<typeof client.translate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.translate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.translate.post>[0]
      options?: Parameters<typeof client.translate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTranslateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.translate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.translate.post>[0]
        options?: Parameters<typeof client.translate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.translate.post>[0]
            options?: Parameters<typeof client.translate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.translate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTranslateFileKey() {
  return ['translate_file', '/translate_file', 'POST'] as const
}

export function usePostTranslateFile<
  TError = Exclude<Awaited<ReturnType<typeof client.translate_file.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.translate_file.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.translate_file.post>[0]
      options?: Parameters<typeof client.translate_file.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTranslateFileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.translate_file.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.translate_file.post>[0]
        options?: Parameters<typeof client.translate_file.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.translate_file.post>[0]
            options?: Parameters<typeof client.translate_file.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.translate_file.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
