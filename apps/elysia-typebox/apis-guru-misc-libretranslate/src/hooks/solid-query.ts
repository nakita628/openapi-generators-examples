import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createPostDetect<
  TError = Exclude<Awaited<ReturnType<typeof client.detect.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.detect.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.detect.post>[0]
            options?: Parameters<typeof client.detect.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDetectMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createFrontendSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.frontend.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.frontend.settings.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.frontend.settings.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFrontendSettingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.frontend.settings.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFrontendSettingsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createLanguages<
  TData = Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.languages.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.languages.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getLanguagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.languages.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLanguagesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostSuggest<
  TError = Exclude<Awaited<ReturnType<typeof client.suggest.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.suggest.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.suggest.post>[0]
            options?: Parameters<typeof client.suggest.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSuggestMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostTranslate<
  TError = Exclude<Awaited<ReturnType<typeof client.translate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.translate.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.translate.post>[0]
            options?: Parameters<typeof client.translate.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTranslateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostTranslateFile<
  TError = Exclude<Awaited<ReturnType<typeof client.translate_file.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.translate_file.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.translate_file.post>[0]
            options?: Parameters<typeof client.translate_file.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostTranslateFileMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
