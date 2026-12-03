import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getSpeakersKey() {
  return ['speakers'] as const
}

export function getSpeakersQueryKey() {
  return ['speakers', '/speakers'] as const
}

export function getSpeakersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.speakers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.speakers.get>>['error'], null>,
>(options?: Parameters<typeof client.speakers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.speakers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSpeakersQueryKey>
  >({
    queryKey: getSpeakersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.speakers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSpeakers<
  TData = Extract<Awaited<ReturnType<typeof client.speakers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.speakers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.speakers.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSpeakersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.speakers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSpeakersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSpeakersMutationKey() {
  return ['speakers', '/speakers', 'POST'] as const
}

export function getPostSpeakersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.speakers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.speakers.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.speakers.post>[0]
      options?: Parameters<typeof client.speakers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSpeakersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.speakers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpeakers<
  TError = Exclude<Awaited<ReturnType<typeof client.speakers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.speakers.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.speakers.post>[0]
            options?: Parameters<typeof client.speakers.post>[1]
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
    const mutationDefaults = getPostSpeakersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteSpeakersMutationKey() {
  return ['speakers', '/speakers', 'DELETE'] as const
}

export function getDeleteSpeakersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.speakers.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.speakers.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.speakers.delete>[0]
      options?: Parameters<typeof client.speakers.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSpeakersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.speakers.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSpeakers<
  TError = Exclude<Awaited<ReturnType<typeof client.speakers.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.speakers.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.speakers.delete>[0]
            options?: Parameters<typeof client.speakers.delete>[1]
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
    const mutationDefaults = getDeleteSpeakersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
