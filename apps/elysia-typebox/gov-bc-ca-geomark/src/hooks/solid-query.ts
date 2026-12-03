import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getGeomarksKey() {
  return ['geomarks'] as const
}

export function getPostGeomarksCopyMutationKey() {
  return ['geomarks', '/geomarks/copy', 'POST'] as const
}

export function getPostGeomarksCopyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.geomarks.copy.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.geomarks.copy.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.geomarks.copy.post>[0]
      options: Parameters<typeof client.geomarks.copy.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGeomarksCopyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.geomarks.copy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGeomarksCopy<
  TError = Exclude<Awaited<ReturnType<typeof client.geomarks.copy.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.geomarks.copy.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.geomarks.copy.post>[0]
            options: Parameters<typeof client.geomarks.copy.post>[1]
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
    const mutationDefaults = getPostGeomarksCopyMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostGeomarksNewMutationKey() {
  return ['geomarks', '/geomarks/new', 'POST'] as const
}

export function getPostGeomarksNewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.geomarks.new.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.geomarks.new.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.geomarks.new.post>[0]
      options?: Parameters<typeof client.geomarks.new.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGeomarksNewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.geomarks.new.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostGeomarksNew<
  TError = Exclude<Awaited<ReturnType<typeof client.geomarks.new.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.geomarks.new.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.geomarks.new.post>[0]
            options?: Parameters<typeof client.geomarks.new.post>[1]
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
    const mutationDefaults = getPostGeomarksNewMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
