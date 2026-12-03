import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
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

export function getPostDetectMutationKey() {
  return ['detect', '/detect', 'POST'] as const
}

export function getPostDetectMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.detect.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.detect.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.detect.post>[0]
      options?: Parameters<typeof client.detect.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.detect.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetect<
  TError = Exclude<Awaited<ReturnType<typeof client.detect.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.detect.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.detect.post>[0]
          options?: Parameters<typeof client.detect.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDetectMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFrontendSettingsQueryKey() {
  return ['frontend', '/frontend/settings'] as const
}

export function getFrontendSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.frontend.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.frontend.settings.get>>['error'], null>,
>(options?: Parameters<typeof client.frontend.settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.frontend.settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFrontendSettingsQueryKey>
  >({
    queryKey: getFrontendSettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.frontend.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFrontendSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.frontend.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.frontend.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.frontend.settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFrontendSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.frontend.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFrontendSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFrontendSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.frontend.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.frontend.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.frontend.settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFrontendSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.frontend.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFrontendSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLanguagesQueryKey() {
  return ['languages', '/languages'] as const
}

export function getLanguagesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.languages.get>>['error'], null>,
>(options?: Parameters<typeof client.languages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLanguagesQueryKey>
  >({
    queryKey: getLanguagesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.languages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLanguages<
  TData = Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.languages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLanguagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.languages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLanguagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLanguages<
  TData = Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.languages.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLanguagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.languages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLanguagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSuggestMutationKey() {
  return ['suggest', '/suggest', 'POST'] as const
}

export function getPostSuggestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.suggest.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.suggest.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.suggest.post>[0]
      options?: Parameters<typeof client.suggest.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSuggestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.suggest.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSuggest<
  TError = Exclude<Awaited<ReturnType<typeof client.suggest.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.suggest.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.suggest.post>[0]
          options?: Parameters<typeof client.suggest.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSuggestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTranslateMutationKey() {
  return ['translate', '/translate', 'POST'] as const
}

export function getPostTranslateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.translate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.translate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.translate.post>[0]
      options?: Parameters<typeof client.translate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTranslateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.translate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTranslate<
  TError = Exclude<Awaited<ReturnType<typeof client.translate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.translate.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.translate.post>[0]
          options?: Parameters<typeof client.translate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTranslateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostTranslateFileMutationKey() {
  return ['translate_file', '/translate_file', 'POST'] as const
}

export function getPostTranslateFileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.translate_file.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.translate_file.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.translate_file.post>[0]
      options?: Parameters<typeof client.translate_file.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTranslateFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.translate_file.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTranslateFile<
  TError = Exclude<Awaited<ReturnType<typeof client.translate_file.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.translate_file.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.translate_file.post>[0]
          options?: Parameters<typeof client.translate_file.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTranslateFileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
