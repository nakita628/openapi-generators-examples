import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getBackendKey() {
  return ['backend'] as const
}

export function getS3BucketsKey() {
  return ['s3Buckets'] as const
}

export function getPostBackendAppIdEnvironmentsBackendEnvironmentNameCloneMutationKey() {
  return [
    'backend',
    '/backend/{appId}/environments/{backendEnvironmentName}/clone',
    'POST',
  ] as const
}

export function getPostBackendAppIdEnvironmentsBackendEnvironmentNameCloneMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backend>['environments']>['clone']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['environments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.backend>['environments']>['clone']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.backend>['environments']>['clone']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.backend>['environments']>['clone']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBackendAppIdEnvironmentsBackendEnvironmentNameCloneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .backend(toValue(params))
        .environments(toValue(params2))
        .clone.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBackendAppIdEnvironmentsBackendEnvironmentNameClone<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backend>['environments']>['clone']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['environments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.backend>['environments']>['clone']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.backend>['environments']>['clone']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.backend>['environments']>['clone']['post']
            >[1]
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
  const mutationDefaults =
    getPostBackendAppIdEnvironmentsBackendEnvironmentNameCloneMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBackendMutationKey() {
  return ['backend', '/backend', 'POST'] as const
}

export function getPostBackendMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.backend.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.backend.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.backend.post>[0]
      options?: Parameters<typeof client.backend.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBackendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.backend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBackend<
  TError = Exclude<Awaited<ReturnType<typeof client.backend.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.backend.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.backend.post>[0]
            options?: Parameters<typeof client.backend.post>[1]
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
  const mutationDefaults = getPostBackendMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBackendAppIdApiMutationKey() {
  return ['backend', '/backend/{appId}/api', 'POST'] as const
}

export function getPostBackendAppIdApiMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backend>['api']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.backend>['api']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.backend>['api']['post']>[0]
      options?: Parameters<ReturnType<typeof client.backend>['api']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBackendAppIdApiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.backend(toValue(params)).api.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBackendAppIdApi<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backend>['api']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.backend>['api']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.backend>['api']['post']>[0]
            options?: Parameters<ReturnType<typeof client.backend>['api']['post']>[1]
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
  const mutationDefaults = getPostBackendAppIdApiMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBackendAppIdAuthMutationKey() {
  return ['backend', '/backend/{appId}/auth', 'POST'] as const
}

export function getPostBackendAppIdAuthMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backend>['auth']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.backend>['auth']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.backend>['auth']['post']>[0]
      options?: Parameters<ReturnType<typeof client.backend>['auth']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBackendAppIdAuthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.backend(toValue(params)).auth.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBackendAppIdAuth<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backend>['auth']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.backend>['auth']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.backend>['auth']['post']>[0]
            options?: Parameters<ReturnType<typeof client.backend>['auth']['post']>[1]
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
  const mutationDefaults = getPostBackendAppIdAuthMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBackendAppIdConfigMutationKey() {
  return ['backend', '/backend/{appId}/config', 'POST'] as const
}

export function getPostBackendAppIdConfigMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backend>['config']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.backend>['config']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.backend>['config']['post']>[0]
      options?: Parameters<ReturnType<typeof client.backend>['config']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBackendAppIdConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.backend(toValue(params)).config.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBackendAppIdConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backend>['config']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.backend>['config']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.backend>['config']['post']>[0]
            options?: Parameters<ReturnType<typeof client.backend>['config']['post']>[1]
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
  const mutationDefaults = getPostBackendAppIdConfigMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBackendAppIdStorageMutationKey() {
  return ['backend', '/backend/{appId}/storage', 'POST'] as const
}

export function getPostBackendAppIdStorageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backend>['storage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.backend>['storage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.backend>['storage']['post']>[0]
      options?: Parameters<ReturnType<typeof client.backend>['storage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBackendAppIdStorageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.backend(toValue(params)).storage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBackendAppIdStorage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backend>['storage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.backend>['storage']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.backend>['storage']['post']>[0]
            options?: Parameters<ReturnType<typeof client.backend>['storage']['post']>[1]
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
  const mutationDefaults = getPostBackendAppIdStorageMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBackendAppIdChallengeMutationKey() {
  return ['backend', '/backend/{appId}/challenge', 'POST'] as const
}

export function getPostBackendAppIdChallengeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backend>['challenge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.backend>['challenge']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.backend>['challenge']['post']>[0]
      options?: Parameters<ReturnType<typeof client.backend>['challenge']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBackendAppIdChallengeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.backend(toValue(params)).challenge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBackendAppIdChallenge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backend>['challenge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.backend>['challenge']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.backend>['challenge']['post']>[0]
            options?: Parameters<ReturnType<typeof client.backend>['challenge']['post']>[1]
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
  const mutationDefaults = getPostBackendAppIdChallengeMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBackendAppIdEnvironmentsBackendEnvironmentNameRemoveMutationKey() {
  return [
    'backend',
    '/backend/{appId}/environments/{backendEnvironmentName}/remove',
    'POST',
  ] as const
}

export function getPostBackendAppIdEnvironmentsBackendEnvironmentNameRemoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backend>['environments']>['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['environments']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.backend>['environments']>['remove']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.backend>['environments']>['remove']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.backend>['environments']>['remove']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBackendAppIdEnvironmentsBackendEnvironmentNameRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .backend(toValue(params))
        .environments(toValue(params2))
        .remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBackendAppIdEnvironmentsBackendEnvironmentNameRemove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backend>['environments']>['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['environments']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.backend>['environments']>['remove']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.backend>['environments']>['remove']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.backend>['environments']>['remove']['post']
            >[1]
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
  const mutationDefaults =
    getPostBackendAppIdEnvironmentsBackendEnvironmentNameRemoveMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBackendAppIdApiBackendEnvironmentNameRemoveMutationKey() {
  return ['backend', '/backend/{appId}/api/{backendEnvironmentName}/remove', 'POST'] as const
}

export function getPostBackendAppIdApiBackendEnvironmentNameRemoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backend>['api']>['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['api']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['api']>['remove']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.backend>['api']>['remove']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.backend>['api']>['remove']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBackendAppIdApiBackendEnvironmentNameRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .backend(toValue(params))
        .api(toValue(params2))
        .remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBackendAppIdApiBackendEnvironmentNameRemove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backend>['api']>['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['api']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.backend>['api']>['remove']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.backend>['api']>['remove']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.backend>['api']>['remove']['post']
            >[1]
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
  const mutationDefaults = getPostBackendAppIdApiBackendEnvironmentNameRemoveMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBackendAppIdAuthBackendEnvironmentNameRemoveMutationKey() {
  return ['backend', '/backend/{appId}/auth/{backendEnvironmentName}/remove', 'POST'] as const
}

export function getPostBackendAppIdAuthBackendEnvironmentNameRemoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backend>['auth']>['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['auth']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['auth']>['remove']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.backend>['auth']>['remove']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.backend>['auth']>['remove']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBackendAppIdAuthBackendEnvironmentNameRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .backend(toValue(params))
        .auth(toValue(params2))
        .remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBackendAppIdAuthBackendEnvironmentNameRemove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backend>['auth']>['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['auth']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.backend>['auth']>['remove']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.backend>['auth']>['remove']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.backend>['auth']>['remove']['post']
            >[1]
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
  const mutationDefaults = getPostBackendAppIdAuthBackendEnvironmentNameRemoveMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBackendAppIdStorageBackendEnvironmentNameRemoveMutationKey() {
  return ['backend', '/backend/{appId}/storage/{backendEnvironmentName}/remove', 'POST'] as const
}

export function getPostBackendAppIdStorageBackendEnvironmentNameRemoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backend>['storage']>['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['storage']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.backend>['storage']>['remove']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.backend>['storage']>['remove']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.backend>['storage']>['remove']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBackendAppIdStorageBackendEnvironmentNameRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .backend(toValue(params))
        .storage(toValue(params2))
        .remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBackendAppIdStorageBackendEnvironmentNameRemove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backend>['storage']>['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['storage']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.backend>['storage']>['remove']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.backend>['storage']>['remove']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.backend>['storage']>['remove']['post']
            >[1]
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
  const mutationDefaults = getPostBackendAppIdStorageBackendEnvironmentNameRemoveMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBackendAppIdChallengeSessionIdRemoveMutationKey() {
  return ['backend', '/backend/{appId}/challenge/{sessionId}/remove', 'POST'] as const
}

export function getPostBackendAppIdChallengeSessionIdRemoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backend>['challenge']>['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['challenge']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.backend>['challenge']>['remove']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.backend>['challenge']>['remove']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.backend>['challenge']>['remove']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBackendAppIdChallengeSessionIdRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .backend(toValue(params))
        .challenge(toValue(params2))
        .remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBackendAppIdChallengeSessionIdRemove<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backend>['challenge']>['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['challenge']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.backend>['challenge']>['remove']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.backend>['challenge']>['remove']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.backend>['challenge']>['remove']['post']
            >[1]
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
  const mutationDefaults = getPostBackendAppIdChallengeSessionIdRemoveMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBackendAppIdApiBackendEnvironmentNameGenerateModelsMutationKey() {
  return [
    'backend',
    '/backend/{appId}/api/{backendEnvironmentName}/generateModels',
    'POST',
  ] as const
}

export function getPostBackendAppIdApiBackendEnvironmentNameGenerateModelsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backend>['api']>['generateModels']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['api']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.backend>['api']>['generateModels']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.backend>['api']>['generateModels']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.backend>['api']>['generateModels']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBackendAppIdApiBackendEnvironmentNameGenerateModelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .backend(toValue(params))
        .api(toValue(params2))
        .generateModels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBackendAppIdApiBackendEnvironmentNameGenerateModels<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backend>['api']>['generateModels']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['api']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.backend>['api']>['generateModels']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.backend>['api']>['generateModels']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.backend>['api']>['generateModels']['post']
            >[1]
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
  const mutationDefaults =
    getPostBackendAppIdApiBackendEnvironmentNameGenerateModelsMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBackendAppIdDetailsMutationKey() {
  return ['backend', '/backend/{appId}/details', 'POST'] as const
}

export function getPostBackendAppIdDetailsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backend>['details']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.backend>['details']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.backend>['details']['post']>[0]
      options?: Parameters<ReturnType<typeof client.backend>['details']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBackendAppIdDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.backend(toValue(params)).details.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBackendAppIdDetails<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backend>['details']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.backend>['details']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.backend>['details']['post']>[0]
            options?: Parameters<ReturnType<typeof client.backend>['details']['post']>[1]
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
  const mutationDefaults = getPostBackendAppIdDetailsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBackendAppIdApiBackendEnvironmentNameDetailsMutationKey() {
  return ['backend', '/backend/{appId}/api/{backendEnvironmentName}/details', 'POST'] as const
}

export function getPostBackendAppIdApiBackendEnvironmentNameDetailsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backend>['api']>['details']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['api']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['api']>['details']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.backend>['api']>['details']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.backend>['api']>['details']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBackendAppIdApiBackendEnvironmentNameDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .backend(toValue(params))
        .api(toValue(params2))
        .details.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBackendAppIdApiBackendEnvironmentNameDetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backend>['api']>['details']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['api']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.backend>['api']>['details']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.backend>['api']>['details']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.backend>['api']>['details']['post']
            >[1]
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
  const mutationDefaults = getPostBackendAppIdApiBackendEnvironmentNameDetailsMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBackendAppIdApiBackendEnvironmentNameGetModelsMutationKey() {
  return ['backend', '/backend/{appId}/api/{backendEnvironmentName}/getModels', 'POST'] as const
}

export function getPostBackendAppIdApiBackendEnvironmentNameGetModelsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backend>['api']>['getModels']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['api']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.backend>['api']>['getModels']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.backend>['api']>['getModels']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.backend>['api']>['getModels']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBackendAppIdApiBackendEnvironmentNameGetModelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .backend(toValue(params))
        .api(toValue(params2))
        .getModels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBackendAppIdApiBackendEnvironmentNameGetModels<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backend>['api']>['getModels']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['api']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.backend>['api']>['getModels']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.backend>['api']>['getModels']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.backend>['api']>['getModels']['post']
            >[1]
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
  const mutationDefaults = getPostBackendAppIdApiBackendEnvironmentNameGetModelsMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBackendAppIdAuthBackendEnvironmentNameDetailsMutationKey() {
  return ['backend', '/backend/{appId}/auth/{backendEnvironmentName}/details', 'POST'] as const
}

export function getPostBackendAppIdAuthBackendEnvironmentNameDetailsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backend>['auth']>['details']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['auth']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['auth']>['details']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.backend>['auth']>['details']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.backend>['auth']>['details']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBackendAppIdAuthBackendEnvironmentNameDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .backend(toValue(params))
        .auth(toValue(params2))
        .details.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBackendAppIdAuthBackendEnvironmentNameDetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backend>['auth']>['details']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['auth']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.backend>['auth']>['details']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.backend>['auth']>['details']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.backend>['auth']>['details']['post']
            >[1]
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
  const mutationDefaults = getPostBackendAppIdAuthBackendEnvironmentNameDetailsMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBackendAppIdJobBackendEnvironmentNameJobIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['job']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.backend>['job']>>[0]>,
) {
  return [
    'backend',
    '/backend/{appId}/job/{backendEnvironmentName}/{jobId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getBackendAppIdJobBackendEnvironmentNameJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['job']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.backend>['job']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.backend>['job']>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getBackendAppIdJobBackendEnvironmentNameJobIdQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .backend(toValue(params))
        .job(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBackendAppIdJobBackendEnvironmentNameJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.backend>['job']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.backend>['job']>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['job']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.backend>['job']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.backend>['job']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.backend>['job']>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getBackendAppIdJobBackendEnvironmentNameJobIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.backend>['job']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getBackendAppIdJobBackendEnvironmentNameJobIdQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .backend(toValue(params))
          .job(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostBackendAppIdJobBackendEnvironmentNameJobIdMutationKey() {
  return ['backend', '/backend/{appId}/job/{backendEnvironmentName}/{jobId}', 'POST'] as const
}

export function getPostBackendAppIdJobBackendEnvironmentNameJobIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.backend>['job']>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['job']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.backend>['job']>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.backend>['job']>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<ReturnType<typeof client.backend>['job']>>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.backend>['job']>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBackendAppIdJobBackendEnvironmentNameJobIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .backend(toValue(params))
        .job(toValue(params2))(toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBackendAppIdJobBackendEnvironmentNameJobId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.backend>['job']>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['job']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.backend>['job']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.backend>['job']>>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.backend>['job']>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.backend>['job']>>['post']
            >[1]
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
  const mutationDefaults = getPostBackendAppIdJobBackendEnvironmentNameJobIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBackendAppIdStorageBackendEnvironmentNameDetailsMutationKey() {
  return ['backend', '/backend/{appId}/storage/{backendEnvironmentName}/details', 'POST'] as const
}

export function getPostBackendAppIdStorageBackendEnvironmentNameDetailsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backend>['storage']>['details']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['storage']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.backend>['storage']>['details']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.backend>['storage']>['details']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.backend>['storage']>['details']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBackendAppIdStorageBackendEnvironmentNameDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .backend(toValue(params))
        .storage(toValue(params2))
        .details.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBackendAppIdStorageBackendEnvironmentNameDetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backend>['storage']>['details']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['storage']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.backend>['storage']>['details']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.backend>['storage']>['details']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.backend>['storage']>['details']['post']
            >[1]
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
  const mutationDefaults = getPostBackendAppIdStorageBackendEnvironmentNameDetailsMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBackendAppIdChallengeSessionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['challenge']>[0]>,
) {
  return [
    'backend',
    '/backend/{appId}/challenge/{sessionId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getBackendAppIdChallengeSessionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['challenge']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.backend>['challenge']>['get']>[0],
) {
  return {
    queryKey: computed(() => getBackendAppIdChallengeSessionIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .backend(toValue(params))
        .challenge(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useBackendAppIdChallengeSessionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['challenge']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['challenge']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['challenge']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['challenge']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['challenge']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getBackendAppIdChallengeSessionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.backend>['challenge']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getBackendAppIdChallengeSessionIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .backend(toValue(params))
          .challenge(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostBackendAppIdAuthBackendEnvironmentNameImportMutationKey() {
  return ['backend', '/backend/{appId}/auth/{backendEnvironmentName}/import', 'POST'] as const
}

export function getPostBackendAppIdAuthBackendEnvironmentNameImportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backend>['auth']>['import']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['auth']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['auth']>['import']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.backend>['auth']>['import']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.backend>['auth']>['import']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBackendAppIdAuthBackendEnvironmentNameImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .backend(toValue(params))
        .auth(toValue(params2))
        .import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBackendAppIdAuthBackendEnvironmentNameImport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backend>['auth']>['import']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['auth']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.backend>['auth']>['import']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.backend>['auth']>['import']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.backend>['auth']>['import']['post']
            >[1]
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
  const mutationDefaults = getPostBackendAppIdAuthBackendEnvironmentNameImportMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBackendAppIdStorageBackendEnvironmentNameImportMutationKey() {
  return ['backend', '/backend/{appId}/storage/{backendEnvironmentName}/import', 'POST'] as const
}

export function getPostBackendAppIdStorageBackendEnvironmentNameImportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backend>['storage']>['import']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['storage']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.backend>['storage']>['import']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.backend>['storage']>['import']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.backend>['storage']>['import']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBackendAppIdStorageBackendEnvironmentNameImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .backend(toValue(params))
        .storage(toValue(params2))
        .import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBackendAppIdStorageBackendEnvironmentNameImport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.backend>['storage']>['import']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['storage']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.backend>['storage']>['import']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.backend>['storage']>['import']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.backend>['storage']>['import']['post']
            >[1]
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
  const mutationDefaults = getPostBackendAppIdStorageBackendEnvironmentNameImportMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBackendAppIdJobBackendEnvironmentNameMutationKey() {
  return ['backend', '/backend/{appId}/job/{backendEnvironmentName}', 'POST'] as const
}

export function getPostBackendAppIdJobBackendEnvironmentNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['job']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['job']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['job']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.backend>['job']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.backend>['job']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBackendAppIdJobBackendEnvironmentNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .backend(toValue(params))
        .job(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBackendAppIdJobBackendEnvironmentName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['job']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['job']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['job']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.backend>['job']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.backend>['job']>['post']>[1]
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
  const mutationDefaults = getPostBackendAppIdJobBackendEnvironmentNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostS3BucketsMutationKey() {
  return ['s3Buckets', '/s3Buckets', 'POST'] as const
}

export function getPostS3BucketsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.s3Buckets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.s3Buckets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.s3Buckets.post>[0]
      options?: Parameters<typeof client.s3Buckets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostS3BucketsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.s3Buckets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostS3Buckets<
  TError = Exclude<Awaited<ReturnType<typeof client.s3Buckets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.s3Buckets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.s3Buckets.post>[0]
            options?: Parameters<typeof client.s3Buckets.post>[1]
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
  const mutationDefaults = getPostS3BucketsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBackendAppIdRemoveMutationKey() {
  return ['backend', '/backend/{appId}/remove', 'POST'] as const
}

export function getPostBackendAppIdRemoveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backend>['remove']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.backend>['remove']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.backend>['remove']['post']>[0]
      options?: Parameters<ReturnType<typeof client.backend>['remove']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBackendAppIdRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.backend(toValue(params)).remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBackendAppIdRemove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backend>['remove']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.backend>['remove']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.backend>['remove']['post']>[0]
            options?: Parameters<ReturnType<typeof client.backend>['remove']['post']>[1]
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
  const mutationDefaults = getPostBackendAppIdRemoveMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBackendAppIdConfigRemoveMutationKey() {
  return ['backend', '/backend/{appId}/config/remove', 'POST'] as const
}

export function getPostBackendAppIdConfigRemoveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backend>['config']['remove']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.backend>['config']['remove']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.backend>['config']['remove']['post']>[0]
      options?: Parameters<ReturnType<typeof client.backend>['config']['remove']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBackendAppIdConfigRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .backend(toValue(params))
        .config.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBackendAppIdConfigRemove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backend>['config']['remove']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.backend>['config']['remove']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.backend>['config']['remove']['post']>[0]
            options?: Parameters<ReturnType<typeof client.backend>['config']['remove']['post']>[1]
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
  const mutationDefaults = getPostBackendAppIdConfigRemoveMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBackendAppIdApiBackendEnvironmentNameMutationKey() {
  return ['backend', '/backend/{appId}/api/{backendEnvironmentName}', 'POST'] as const
}

export function getPostBackendAppIdApiBackendEnvironmentNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['api']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['api']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['api']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.backend>['api']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.backend>['api']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBackendAppIdApiBackendEnvironmentNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .backend(toValue(params))
        .api(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBackendAppIdApiBackendEnvironmentName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['api']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['api']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['api']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.backend>['api']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.backend>['api']>['post']>[1]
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
  const mutationDefaults = getPostBackendAppIdApiBackendEnvironmentNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBackendAppIdAuthBackendEnvironmentNameMutationKey() {
  return ['backend', '/backend/{appId}/auth/{backendEnvironmentName}', 'POST'] as const
}

export function getPostBackendAppIdAuthBackendEnvironmentNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['auth']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['auth']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['auth']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.backend>['auth']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.backend>['auth']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBackendAppIdAuthBackendEnvironmentNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .backend(toValue(params))
        .auth(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBackendAppIdAuthBackendEnvironmentName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['auth']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['auth']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['auth']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.backend>['auth']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.backend>['auth']>['post']>[1]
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
  const mutationDefaults = getPostBackendAppIdAuthBackendEnvironmentNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBackendAppIdConfigUpdateMutationKey() {
  return ['backend', '/backend/{appId}/config/update', 'POST'] as const
}

export function getPostBackendAppIdConfigUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backend>['config']['update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.backend>['config']['update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.backend>['config']['update']['post']>[0]
      options?: Parameters<ReturnType<typeof client.backend>['config']['update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBackendAppIdConfigUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .backend(toValue(params))
        .config.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBackendAppIdConfigUpdate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backend>['config']['update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.backend>['config']['update']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.backend>['config']['update']['post']>[0]
            options?: Parameters<ReturnType<typeof client.backend>['config']['update']['post']>[1]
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
  const mutationDefaults = getPostBackendAppIdConfigUpdateMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBackendAppIdStorageBackendEnvironmentNameMutationKey() {
  return ['backend', '/backend/{appId}/storage/{backendEnvironmentName}', 'POST'] as const
}

export function getPostBackendAppIdStorageBackendEnvironmentNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['storage']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['storage']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['storage']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.backend>['storage']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.backend>['storage']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBackendAppIdStorageBackendEnvironmentNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .backend(toValue(params))
        .storage(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBackendAppIdStorageBackendEnvironmentName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['storage']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.backend>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.backend>['storage']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.backend>['storage']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.backend>['storage']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.backend>['storage']>['post']
            >[1]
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
  const mutationDefaults = getPostBackendAppIdStorageBackendEnvironmentNameMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
