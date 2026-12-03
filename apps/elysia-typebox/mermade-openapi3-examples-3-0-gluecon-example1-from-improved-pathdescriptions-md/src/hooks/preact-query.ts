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

export function useSpeakers<
  TData = Extract<Awaited<ReturnType<typeof client.speakers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.speakers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.speakers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSpeakersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.speakers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSpeakersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSpeakers<
  TData = Extract<Awaited<ReturnType<typeof client.speakers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.speakers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.speakers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSpeakersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.speakers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSpeakersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostSpeakers<
  TError = Exclude<Awaited<ReturnType<typeof client.speakers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.speakers.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.speakers.post>[0]
          options?: Parameters<typeof client.speakers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSpeakersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useDeleteSpeakers<
  TError = Exclude<Awaited<ReturnType<typeof client.speakers.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.speakers.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.speakers.delete>[0]
          options?: Parameters<typeof client.speakers.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSpeakersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
