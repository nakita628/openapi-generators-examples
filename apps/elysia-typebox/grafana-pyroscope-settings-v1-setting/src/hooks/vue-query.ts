import { useMutation, mutationOptions } from '@tanstack/vue-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getSettingsV1SettingsServiceKey() {
  return ['settings.v1.SettingsService'] as const
}

export function getPostSettingsV1SettingsServiceDeleteMutationKey() {
  return ['settings.v1.SettingsService', '/settings.v1.SettingsService/Delete', 'POST'] as const
}

export function getPostSettingsV1SettingsServiceDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['settings.v1.SettingsService']['Delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['settings.v1.SettingsService']['Delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['settings.v1.SettingsService']['Delete']['post']>[0]
      options: Parameters<(typeof client)['settings.v1.SettingsService']['Delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsV1SettingsServiceDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['settings.v1.SettingsService'].Delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsV1SettingsServiceDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['settings.v1.SettingsService']['Delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['settings.v1.SettingsService']['Delete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['settings.v1.SettingsService']['Delete']['post']>[0]
            options: Parameters<(typeof client)['settings.v1.SettingsService']['Delete']['post']>[1]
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
  const mutationDefaults = getPostSettingsV1SettingsServiceDeleteMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSettingsV1SettingsServiceGetMutationKey() {
  return ['settings.v1.SettingsService', '/settings.v1.SettingsService/Get', 'POST'] as const
}

export function getPostSettingsV1SettingsServiceGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['settings.v1.SettingsService']['Get']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['settings.v1.SettingsService']['Get']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['settings.v1.SettingsService']['Get']['post']>[0]
      options: Parameters<(typeof client)['settings.v1.SettingsService']['Get']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsV1SettingsServiceGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['settings.v1.SettingsService'].Get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsV1SettingsServiceGet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['settings.v1.SettingsService']['Get']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['settings.v1.SettingsService']['Get']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['settings.v1.SettingsService']['Get']['post']>[0]
            options: Parameters<(typeof client)['settings.v1.SettingsService']['Get']['post']>[1]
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
  const mutationDefaults = getPostSettingsV1SettingsServiceGetMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSettingsV1SettingsServiceSetMutationKey() {
  return ['settings.v1.SettingsService', '/settings.v1.SettingsService/Set', 'POST'] as const
}

export function getPostSettingsV1SettingsServiceSetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['settings.v1.SettingsService']['Set']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['settings.v1.SettingsService']['Set']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['settings.v1.SettingsService']['Set']['post']>[0]
      options: Parameters<(typeof client)['settings.v1.SettingsService']['Set']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSettingsV1SettingsServiceSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['settings.v1.SettingsService'].Set.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSettingsV1SettingsServiceSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['settings.v1.SettingsService']['Set']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['settings.v1.SettingsService']['Set']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['settings.v1.SettingsService']['Set']['post']>[0]
            options: Parameters<(typeof client)['settings.v1.SettingsService']['Set']['post']>[1]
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
  const mutationDefaults = getPostSettingsV1SettingsServiceSetMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
