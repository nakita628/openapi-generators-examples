import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getAnalyticsKey() {
  return ['analytics'] as const
}

export function getBalanceKey() {
  return ['balance'] as const
}

export function getContactsKey() {
  return ['contacts'] as const
}

export function getHooksKey() {
  return ['hooks'] as const
}

export function getLookupKey() {
  return ['lookup'] as const
}

export function getPricingKey() {
  return ['pricing'] as const
}

export function getSmsKey() {
  return ['sms'] as const
}

export function getStatusKey() {
  return ['status'] as const
}

export function getValidateForVoiceKey() {
  return ['validate_for_voice'] as const
}

export function getVoiceKey() {
  return ['voice'] as const
}

export function getAnalyticsQueryKey(options?: Parameters<typeof client.analytics.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['analytics', '/analytics', keyArgs] as const
}

export function getAnalyticsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.analytics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.get>>['error'], null>,
>(options?: Parameters<typeof client.analytics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.analytics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAnalyticsQueryKey>
  >({
    queryKey: getAnalyticsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.analytics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAnalytics<
  TData = Extract<Awaited<ReturnType<typeof client.analytics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.analytics.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.analytics.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAnalyticsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.analytics.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAnalyticsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getBalanceQueryKey() {
  return ['balance', '/balance'] as const
}

export function getBalanceQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.balance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.balance.get>>['error'], null>,
>(options?: Parameters<typeof client.balance.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.balance.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBalanceQueryKey>
  >({
    queryKey: getBalanceQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.balance.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBalance<
  TData = Extract<Awaited<ReturnType<typeof client.balance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.balance.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.balance.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBalanceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.balance.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBalanceQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getContactsQueryKey(options: Parameters<typeof client.contacts.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['contacts', '/contacts', keyArgs] as const
}

export function getContactsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.get>>['error'], null>,
>(options: Parameters<typeof client.contacts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getContactsQueryKey>
  >({
    queryKey: getContactsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.contacts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createContacts<
  TData = Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.contacts.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getContactsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.contacts.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getContactsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostContactsMutationKey() {
  return ['contacts', '/contacts', 'POST'] as const
}

export function getPostContactsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.contacts.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.contacts.post>[0]
      options: Parameters<typeof client.contacts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostContactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.contacts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostContacts<
  TError = Exclude<Awaited<ReturnType<typeof client.contacts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.contacts.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.contacts.post>[0]
            options: Parameters<typeof client.contacts.post>[1]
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
    const mutationDefaults = getPostContactsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getHooksQueryKey(options: Parameters<typeof client.hooks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['hooks', '/hooks', keyArgs] as const
}

export function getHooksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.hooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hooks.get>>['error'], null>,
>(options: Parameters<typeof client.hooks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.hooks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHooksQueryKey>
  >({
    queryKey: getHooksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hooks.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHooks<
  TData = Extract<Awaited<ReturnType<typeof client.hooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hooks.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.hooks.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHooksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.hooks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getHooksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostHooksMutationKey() {
  return ['hooks', '/hooks', 'POST'] as const
}

export function getPostHooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.hooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.hooks.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.hooks.post>[0]
      options: Parameters<typeof client.hooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostHooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.hooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostHooks<
  TError = Exclude<Awaited<ReturnType<typeof client.hooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.hooks.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.hooks.post>[0]
            options: Parameters<typeof client.hooks.post>[1]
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
    const mutationDefaults = getPostHooksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostLookupMutationKey() {
  return ['lookup', '/lookup', 'POST'] as const
}

export function getPostLookupMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.lookup.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.lookup.post>[0]
      options: Parameters<typeof client.lookup.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLookupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lookup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLookup<
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.lookup.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.lookup.post>[0]
            options: Parameters<typeof client.lookup.post>[1]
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
    const mutationDefaults = getPostLookupMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostLookupCnamMutationKey() {
  return ['lookup', '/lookup/cnam', 'POST'] as const
}

export function getPostLookupCnamMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.cnam.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.lookup.cnam.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.lookup.cnam.post>[0]
      options: Parameters<typeof client.lookup.cnam.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLookupCnamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lookup.cnam.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLookupCnam<
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.cnam.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.lookup.cnam.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.lookup.cnam.post>[0]
            options: Parameters<typeof client.lookup.cnam.post>[1]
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
    const mutationDefaults = getPostLookupCnamMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostLookupFormatMutationKey() {
  return ['lookup', '/lookup/format', 'POST'] as const
}

export function getPostLookupFormatMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.format.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.lookup.format.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.lookup.format.post>[0]
      options: Parameters<typeof client.lookup.format.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLookupFormatMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lookup.format.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLookupFormat<
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.format.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.lookup.format.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.lookup.format.post>[0]
            options: Parameters<typeof client.lookup.format.post>[1]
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
    const mutationDefaults = getPostLookupFormatMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostLookupHlrMutationKey() {
  return ['lookup', '/lookup/hlr', 'POST'] as const
}

export function getPostLookupHlrMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.hlr.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.lookup.hlr.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.lookup.hlr.post>[0]
      options: Parameters<typeof client.lookup.hlr.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLookupHlrMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lookup.hlr.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLookupHlr<
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.hlr.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.lookup.hlr.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.lookup.hlr.post>[0]
            options: Parameters<typeof client.lookup.hlr.post>[1]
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
    const mutationDefaults = getPostLookupHlrMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostLookupMnpMutationKey() {
  return ['lookup', '/lookup/mnp', 'POST'] as const
}

export function getPostLookupMnpMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.mnp.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.lookup.mnp.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.lookup.mnp.post>[0]
      options: Parameters<typeof client.lookup.mnp.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLookupMnpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.lookup.mnp.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLookupMnp<
  TError = Exclude<Awaited<ReturnType<typeof client.lookup.mnp.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.lookup.mnp.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.lookup.mnp.post>[0]
            options: Parameters<typeof client.lookup.mnp.post>[1]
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
    const mutationDefaults = getPostLookupMnpMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPricingQueryKey(options?: Parameters<typeof client.pricing.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['pricing', '/pricing', keyArgs] as const
}

export function getPricingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.pricing.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pricing.get>>['error'], null>,
>(options?: Parameters<typeof client.pricing.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.pricing.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPricingQueryKey>
  >({
    queryKey: getPricingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.pricing.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPricing<
  TData = Extract<Awaited<ReturnType<typeof client.pricing.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.pricing.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.pricing.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPricingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.pricing.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPricingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSmsMutationKey() {
  return ['sms', '/sms', 'POST'] as const
}

export function getPostSmsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sms.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sms.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.sms.post>[0]
      options: Parameters<typeof client.sms.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSmsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sms.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSms<
  TError = Exclude<Awaited<ReturnType<typeof client.sms.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sms.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.sms.post>[0]
            options: Parameters<typeof client.sms.post>[1]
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
    const mutationDefaults = getPostSmsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getStatusQueryKey(options: Parameters<typeof client.status.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['status', '/status', keyArgs] as const
}

export function getStatusQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(options: Parameters<typeof client.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatusQueryKey>
  >({
    queryKey: getStatusQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStatus<
  TData = Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.status.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getStatusQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostValidateForVoiceMutationKey() {
  return ['validate_for_voice', '/validate_for_voice', 'POST'] as const
}

export function getPostValidateForVoiceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.validate_for_voice.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.validate_for_voice.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.validate_for_voice.post>[0]
      options: Parameters<typeof client.validate_for_voice.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostValidateForVoiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.validate_for_voice.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostValidateForVoice<
  TError = Exclude<Awaited<ReturnType<typeof client.validate_for_voice.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.validate_for_voice.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.validate_for_voice.post>[0]
            options: Parameters<typeof client.validate_for_voice.post>[1]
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
    const mutationDefaults = getPostValidateForVoiceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostVoiceMutationKey() {
  return ['voice', '/voice', 'POST'] as const
}

export function getPostVoiceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.voice.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.voice.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.voice.post>[0]
      options: Parameters<typeof client.voice.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVoiceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.voice.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostVoice<
  TError = Exclude<Awaited<ReturnType<typeof client.voice.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.voice.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.voice.post>[0]
            options: Parameters<typeof client.voice.post>[1]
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
    const mutationDefaults = getPostVoiceMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
