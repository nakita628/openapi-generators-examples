import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getJsontoxmlKey() {
  return ['jsontoxml'] as const
}

export function getXmltojsonKey() {
  return ['xmltojson'] as const
}

export function getPostJsontoxmlMutationKey() {
  return ['jsontoxml', '/jsontoxml', 'POST'] as const
}

export function getPostJsontoxmlMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.jsontoxml.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.jsontoxml.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.jsontoxml.post>[0]
      options?: Parameters<typeof client.jsontoxml.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostJsontoxmlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jsontoxml.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostJsontoxml<
  TError = Exclude<Awaited<ReturnType<typeof client.jsontoxml.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.jsontoxml.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.jsontoxml.post>[0]
            options?: Parameters<typeof client.jsontoxml.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostJsontoxmlMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostXmltojsonMutationKey() {
  return ['xmltojson', '/xmltojson', 'POST'] as const
}

export function getPostXmltojsonMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.xmltojson.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.xmltojson.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.xmltojson.post>[0]
      options?: Parameters<typeof client.xmltojson.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXmltojsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.xmltojson.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostXmltojson<
  TError = Exclude<Awaited<ReturnType<typeof client.xmltojson.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.xmltojson.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.xmltojson.post>[0]
            options?: Parameters<typeof client.xmltojson.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostXmltojsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
