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

export function getAppidAppIdKey() {
  return ['appid-<appId>'] as const
}

export function getConfigKey() {
  return ['config'] as const
}

export function getRecipeKey() {
  return ['recipe'] as const
}

export function getAppidAppIdRecipeAccountlinkingUserPrimaryCheckQueryKey(
  options: Parameters<
    (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['primary']['check']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'appid-<appId>',
    '/appid-<appId>/recipe/accountlinking/user/primary/check',
    keyArgs,
  ] as const
}

export function getAppidAppIdRecipeAccountlinkingUserPrimaryCheckQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['primary']['check']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['primary']['check']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['primary']['check']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['primary']['check']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdRecipeAccountlinkingUserPrimaryCheckQueryKey>
  >({
    queryKey: getAppidAppIdRecipeAccountlinkingUserPrimaryCheckQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client[
        'appid-<appId>'
      ].recipe.accountlinking.user.primary.check.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdRecipeAccountlinkingUserPrimaryCheck<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['primary']['check']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['primary']['check']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['primary']['check']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeAccountlinkingUserPrimaryCheckQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['primary']['check']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAppidAppIdRecipeAccountlinkingUserPrimaryCheckQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppidAppIdRecipeAccountlinkingUserPrimaryCheck<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['primary']['check']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['primary']['check']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['primary']['check']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeAccountlinkingUserPrimaryCheckQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['primary']['check']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAppidAppIdRecipeAccountlinkingUserPrimaryCheckQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAppidAppIdRecipeAccountlinkingUserLinkCheckQueryKey(
  options: Parameters<
    (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['link']['check']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/recipe/accountlinking/user/link/check', keyArgs] as const
}

export function getAppidAppIdRecipeAccountlinkingUserLinkCheckQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['link']['check']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['link']['check']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['link']['check']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['link']['check']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdRecipeAccountlinkingUserLinkCheckQueryKey>
  >({
    queryKey: getAppidAppIdRecipeAccountlinkingUserLinkCheckQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client[
        'appid-<appId>'
      ].recipe.accountlinking.user.link.check.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdRecipeAccountlinkingUserLinkCheck<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['link']['check']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['link']['check']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['link']['check']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeAccountlinkingUserLinkCheckQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['link']['check']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAppidAppIdRecipeAccountlinkingUserLinkCheckQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppidAppIdRecipeAccountlinkingUserLinkCheck<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['link']['check']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['link']['check']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['link']['check']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeAccountlinkingUserLinkCheckQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['link']['check']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAppidAppIdRecipeAccountlinkingUserLinkCheckQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAppidAppIdRecipeAccountlinkingUserPrimaryMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/accountlinking/user/primary', 'POST'] as const
}

export function getPostAppidAppIdRecipeAccountlinkingUserPrimaryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['primary']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['primary']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['primary']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['primary']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdRecipeAccountlinkingUserPrimaryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'].recipe.accountlinking.user.primary.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdRecipeAccountlinkingUserPrimary<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['primary']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['primary']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['primary']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['primary']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdRecipeAccountlinkingUserPrimaryMutationOptions<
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

export function getPostAppidAppIdRecipeAccountlinkingUserLinkMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/accountlinking/user/link', 'POST'] as const
}

export function getPostAppidAppIdRecipeAccountlinkingUserLinkMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['link']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['link']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['link']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['link']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdRecipeAccountlinkingUserLinkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'].recipe.accountlinking.user.link.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdRecipeAccountlinkingUserLink<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['link']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['link']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['link']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['link']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdRecipeAccountlinkingUserLinkMutationOptions<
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

export function getPostAppidAppIdRecipeAccountlinkingUserUnlinkMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/accountlinking/user/unlink', 'POST'] as const
}

export function getPostAppidAppIdRecipeAccountlinkingUserUnlinkMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['unlink']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['unlink']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['unlink']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['unlink']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdRecipeAccountlinkingUserUnlinkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'].recipe.accountlinking.user.unlink.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdRecipeAccountlinkingUserUnlink<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['unlink']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['unlink']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['unlink']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['unlink']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdRecipeAccountlinkingUserUnlinkMutationOptions<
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

export function getPutAppidAppIdRecipeTotpDeviceMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/totp/device', 'PUT'] as const
}

export function getPutAppidAppIdRecipeTotpDeviceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['totp']['device']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['totp']['device']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['appid-<appId>']['recipe']['totp']['device']['put']>[0]
      options?: Parameters<(typeof client)['appid-<appId>']['recipe']['totp']['device']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAppidAppIdRecipeTotpDeviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'].recipe.totp.device.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAppidAppIdRecipeTotpDevice<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['totp']['device']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['totp']['device']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['appid-<appId>']['recipe']['totp']['device']['put']>[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['recipe']['totp']['device']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAppidAppIdRecipeTotpDeviceMutationOptions<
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

export function getPostAppidAppIdRecipeTotpDeviceMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/totp/device', 'POST'] as const
}

export function getPostAppidAppIdRecipeTotpDeviceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['totp']['device']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['totp']['device']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['appid-<appId>']['recipe']['totp']['device']['post']>[0]
      options?: Parameters<(typeof client)['appid-<appId>']['recipe']['totp']['device']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdRecipeTotpDeviceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'].recipe.totp.device.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdRecipeTotpDevice<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['totp']['device']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['totp']['device']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['appid-<appId>']['recipe']['totp']['device']['post']>[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['recipe']['totp']['device']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdRecipeTotpDeviceMutationOptions<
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

export function getAppidAppIdRecipeTotpDeviceListQueryKey(
  options: Parameters<
    (typeof client)['appid-<appId>']['recipe']['totp']['device']['list']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/recipe/totp/device/list', keyArgs] as const
}

export function getAppidAppIdRecipeTotpDeviceListQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['totp']['device']['list']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['totp']['device']['list']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client)['appid-<appId>']['recipe']['totp']['device']['list']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['recipe']['totp']['device']['list']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdRecipeTotpDeviceListQueryKey>
  >({
    queryKey: getAppidAppIdRecipeTotpDeviceListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>'].recipe.totp.device.list.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdRecipeTotpDeviceList<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['totp']['device']['list']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['totp']['device']['list']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['appid-<appId>']['recipe']['totp']['device']['list']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeTotpDeviceListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['appid-<appId>']['recipe']['totp']['device']['list']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAppidAppIdRecipeTotpDeviceListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppidAppIdRecipeTotpDeviceList<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['totp']['device']['list']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['totp']['device']['list']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['appid-<appId>']['recipe']['totp']['device']['list']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeTotpDeviceListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['appid-<appId>']['recipe']['totp']['device']['list']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAppidAppIdRecipeTotpDeviceListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostRecipeTotpDeviceImportMutationKey() {
  return ['recipe', '/recipe/totp/device/import', 'POST'] as const
}

export function getPostRecipeTotpDeviceImportMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.totp.device.import.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.recipe.totp.device.import.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.recipe.totp.device.import.post>[0]
      options?: Parameters<typeof client.recipe.totp.device.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRecipeTotpDeviceImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipe.totp.device.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRecipeTotpDeviceImport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.totp.device.import.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.recipe.totp.device.import.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.recipe.totp.device.import.post>[0]
          options?: Parameters<typeof client.recipe.totp.device.import.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRecipeTotpDeviceImportMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAppidAppIdRecipeTotpDeviceRemoveMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/totp/device/remove', 'POST'] as const
}

export function getPostAppidAppIdRecipeTotpDeviceRemoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['totp']['device']['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['recipe']['totp']['device']['remove']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['totp']['device']['remove']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['totp']['device']['remove']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdRecipeTotpDeviceRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'].recipe.totp.device.remove.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdRecipeTotpDeviceRemove<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['totp']['device']['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['recipe']['totp']['device']['remove']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['recipe']['totp']['device']['remove']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['recipe']['totp']['device']['remove']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdRecipeTotpDeviceRemoveMutationOptions<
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

export function getPostAppidAppIdTenantIdRecipeTotpVerifyMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/totp/verify', 'POST'] as const
}

export function getPostAppidAppIdTenantIdRecipeTotpVerifyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['totp']['verify']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['totp']['verify']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['totp']['verify']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['totp']['verify']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdTenantIdRecipeTotpVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>']['<tenantId>'].recipe.totp.verify.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdTenantIdRecipeTotpVerify<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['totp']['verify']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['totp']['verify']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['totp']['verify']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['totp']['verify']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdTenantIdRecipeTotpVerifyMutationOptions<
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

export function getPostAppidAppIdTenantIdRecipeTotpDeviceVerifyMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/totp/device/verify', 'POST'] as const
}

export function getPostAppidAppIdTenantIdRecipeTotpDeviceVerifyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['totp']['device']['verify']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['totp']['device']['verify']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['totp']['device']['verify']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['totp']['device']['verify']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdTenantIdRecipeTotpDeviceVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'][
        '<tenantId>'
      ].recipe.totp.device.verify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdTenantIdRecipeTotpDeviceVerify<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['totp']['device']['verify']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['totp']['device']['verify']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['totp']['device']['verify']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['totp']['device']['verify']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdTenantIdRecipeTotpDeviceVerifyMutationOptions<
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

export function getAppidAppIdRecipeUseridMapQueryKey(
  options: Parameters<(typeof client)['appid-<appId>']['recipe']['userid']['map']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/recipe/userid/map', keyArgs] as const
}

export function getAppidAppIdRecipeUseridMapQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['userid']['map']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['userid']['map']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['appid-<appId>']['recipe']['userid']['map']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['userid']['map']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdRecipeUseridMapQueryKey>
  >({
    queryKey: getAppidAppIdRecipeUseridMapQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>'].recipe.userid.map.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdRecipeUseridMap<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['userid']['map']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['userid']['map']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['userid']['map']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeUseridMapQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['appid-<appId>']['recipe']['userid']['map']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAppidAppIdRecipeUseridMapQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAppidAppIdRecipeUseridMap<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['userid']['map']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['userid']['map']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['userid']['map']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeUseridMapQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['appid-<appId>']['recipe']['userid']['map']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAppidAppIdRecipeUseridMapQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAppidAppIdRecipeUseridMapMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/userid/map', 'POST'] as const
}

export function getPostAppidAppIdRecipeUseridMapMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['userid']['map']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['userid']['map']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['appid-<appId>']['recipe']['userid']['map']['post']>[0]
      options?: Parameters<(typeof client)['appid-<appId>']['recipe']['userid']['map']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdRecipeUseridMapMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'].recipe.userid.map.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdRecipeUseridMap<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['userid']['map']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['userid']['map']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['appid-<appId>']['recipe']['userid']['map']['post']>[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['recipe']['userid']['map']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdRecipeUseridMapMutationOptions<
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

export function getPostAppidAppIdRecipeUseridMapRemoveMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/userid/map/remove', 'POST'] as const
}

export function getPostAppidAppIdRecipeUseridMapRemoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['userid']['map']['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['recipe']['userid']['map']['remove']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['userid']['map']['remove']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['userid']['map']['remove']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdRecipeUseridMapRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'].recipe.userid.map.remove.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdRecipeUseridMapRemove<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['userid']['map']['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['recipe']['userid']['map']['remove']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['recipe']['userid']['map']['remove']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['recipe']['userid']['map']['remove']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdRecipeUseridMapRemoveMutationOptions<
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

export function getPutAppidAppIdRecipeUseridExternalUserIdInfoMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/userid/external-user-id-info', 'PUT'] as const
}

export function getPutAppidAppIdRecipeUseridExternalUserIdInfoMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['userid']['external-user-id-info']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['userid']['external-user-id-info']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['userid']['external-user-id-info']['put']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['userid']['external-user-id-info']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAppidAppIdRecipeUseridExternalUserIdInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'].recipe.userid[
        'external-user-id-info'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAppidAppIdRecipeUseridExternalUserIdInfo<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['userid']['external-user-id-info']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['recipe']['userid']['external-user-id-info']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['recipe']['userid']['external-user-id-info']['put']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['recipe']['userid']['external-user-id-info']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAppidAppIdRecipeUseridExternalUserIdInfoMutationOptions<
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

export function getPostAppidAppIdTenantIdRecipeSigninupCodeCheckMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/signinup/code/check', 'POST'] as const
}

export function getPostAppidAppIdTenantIdRecipeSigninupCodeCheckMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['check']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['check']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['check']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['check']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdTenantIdRecipeSigninupCodeCheckMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'][
        '<tenantId>'
      ].recipe.signinup.code.check.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdTenantIdRecipeSigninupCodeCheck<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['check']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['check']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['check']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['check']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdTenantIdRecipeSigninupCodeCheckMutationOptions<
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

export function getPostAppidAppIdTenantIdRecipeSigninupCodeConsumeMutationKey() {
  return [
    'appid-<appId>',
    '/appid-<appId>/<tenantId>/recipe/signinup/code/consume',
    'POST',
  ] as const
}

export function getPostAppidAppIdTenantIdRecipeSigninupCodeConsumeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['consume']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['consume']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['consume']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['consume']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdTenantIdRecipeSigninupCodeConsumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'][
        '<tenantId>'
      ].recipe.signinup.code.consume.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdTenantIdRecipeSigninupCodeConsume<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['consume']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['consume']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['consume']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['consume']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdTenantIdRecipeSigninupCodeConsumeMutationOptions<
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

export function getPostAppidAppIdTenantIdRecipeSigninupCodeMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/signinup/code', 'POST'] as const
}

export function getPostAppidAppIdTenantIdRecipeSigninupCodeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdTenantIdRecipeSigninupCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>']['<tenantId>'].recipe.signinup.code.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdTenantIdRecipeSigninupCode<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdTenantIdRecipeSigninupCodeMutationOptions<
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

export function getPostAppidAppIdTenantIdRecipeSigninupCodeRemoveMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/signinup/code/remove', 'POST'] as const
}

export function getPostAppidAppIdTenantIdRecipeSigninupCodeRemoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['remove']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['remove']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['remove']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['remove']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdTenantIdRecipeSigninupCodeRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'][
        '<tenantId>'
      ].recipe.signinup.code.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdTenantIdRecipeSigninupCodeRemove<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['remove']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['remove']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['remove']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['remove']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdTenantIdRecipeSigninupCodeRemoveMutationOptions<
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

export function getAppidAppIdTenantIdRecipeSigninupCodesQueryKey(
  options?: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['codes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/signinup/codes', keyArgs] as const
}

export function getAppidAppIdTenantIdRecipeSigninupCodesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['codes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['codes']['get']
      >
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['codes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['codes']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdTenantIdRecipeSigninupCodesQueryKey>
  >({
    queryKey: getAppidAppIdTenantIdRecipeSigninupCodesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>']['<tenantId>'].recipe.signinup.codes.get(
        { ...options, fetch: { ...options?.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdTenantIdRecipeSigninupCodes<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['codes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['codes']['get']
      >
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['codes']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdTenantIdRecipeSigninupCodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['codes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAppidAppIdTenantIdRecipeSigninupCodesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppidAppIdTenantIdRecipeSigninupCodes<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['codes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['codes']['get']
      >
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['codes']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdTenantIdRecipeSigninupCodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['codes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAppidAppIdTenantIdRecipeSigninupCodesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAppidAppIdTenantIdRecipeSigninupCodesRemoveMutationKey() {
  return [
    'appid-<appId>',
    '/appid-<appId>/<tenantId>/recipe/signinup/codes/remove',
    'POST',
  ] as const
}

export function getPostAppidAppIdTenantIdRecipeSigninupCodesRemoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['codes']['remove']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['codes']['remove']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['codes']['remove']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['codes']['remove']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdTenantIdRecipeSigninupCodesRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'][
        '<tenantId>'
      ].recipe.signinup.codes.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdTenantIdRecipeSigninupCodesRemove<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['codes']['remove']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['codes']['remove']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['codes']['remove']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['codes']['remove']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdTenantIdRecipeSigninupCodesRemoveMutationOptions<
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

export function getAppidAppIdTenantIdRecipeUserQueryKey(
  options?: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/user⠀⠀', keyArgs] as const
}

export function getAppidAppIdTenantIdRecipeUserQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdTenantIdRecipeUserQueryKey>
  >({
    queryKey: getAppidAppIdTenantIdRecipeUserQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>']['<tenantId>'].recipe['user⠀⠀'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdTenantIdRecipeUser<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdTenantIdRecipeUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAppidAppIdTenantIdRecipeUserQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppidAppIdTenantIdRecipeUser<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdTenantIdRecipeUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAppidAppIdTenantIdRecipeUserQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAppidAppIdTenantIdRecipeUserMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/user⠀⠀', 'PUT'] as const
}

export function getPutAppidAppIdTenantIdRecipeUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['put']>[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAppidAppIdTenantIdRecipeUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>']['<tenantId>'].recipe['user⠀⠀'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutAppidAppIdTenantIdRecipeUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['put']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAppidAppIdTenantIdRecipeUserMutationOptions<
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

export function getPostAppidAppIdTenantIdRecipeSigninMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/signin', 'POST'] as const
}

export function getPostAppidAppIdTenantIdRecipeSigninMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['signin']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['signin']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signin']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signin']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdTenantIdRecipeSigninMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>']['<tenantId>'].recipe.signin.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdTenantIdRecipeSignin<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['signin']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['signin']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signin']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signin']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdTenantIdRecipeSigninMutationOptions<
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

export function getPostAppidAppIdTenantIdRecipeSignupMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/signup', 'POST'] as const
}

export function getPostAppidAppIdTenantIdRecipeSignupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['signup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['signup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signup']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdTenantIdRecipeSignupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>']['<tenantId>'].recipe.signup.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdTenantIdRecipeSignup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['signup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['signup']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signup']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signup']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdTenantIdRecipeSignupMutationOptions<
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

export function getAppidAppIdTenantIdRecipeUserQueryKey(
  options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/user', keyArgs] as const
}

export function getAppidAppIdTenantIdRecipeUserQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdTenantIdRecipeUserQueryKey>
  >({
    queryKey: getAppidAppIdTenantIdRecipeUserQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>']['<tenantId>'].recipe.user.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdTenantIdRecipeUser<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdTenantIdRecipeUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAppidAppIdTenantIdRecipeUserQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppidAppIdTenantIdRecipeUser<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdTenantIdRecipeUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAppidAppIdTenantIdRecipeUserQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAppidAppIdTenantIdRecipeUserMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/user', 'PUT'] as const
}

export function getPutAppidAppIdTenantIdRecipeUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['put']>[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAppidAppIdTenantIdRecipeUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>']['<tenantId>'].recipe.user.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutAppidAppIdTenantIdRecipeUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['put']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAppidAppIdTenantIdRecipeUserMutationOptions<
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

export function getPostAppidAppIdTenantIdRecipeUserPasswordResetTokenMutationKey() {
  return [
    'appid-<appId>',
    '/appid-<appId>/<tenantId>/recipe/user/password/reset/token',
    'POST',
  ] as const
}

export function getPostAppidAppIdTenantIdRecipeUserPasswordResetTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['token']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['token']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['token']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['token']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdTenantIdRecipeUserPasswordResetTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'][
        '<tenantId>'
      ].recipe.user.password.reset.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdTenantIdRecipeUserPasswordResetToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['token']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['token']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['token']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['token']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdTenantIdRecipeUserPasswordResetTokenMutationOptions<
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

export function getPostAppidAppIdTenantIdRecipeUserPasswordResetMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/user/password/reset', 'POST'] as const
}

export function getPostAppidAppIdTenantIdRecipeUserPasswordResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdTenantIdRecipeUserPasswordResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'][
        '<tenantId>'
      ].recipe.user.password.reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdTenantIdRecipeUserPasswordReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdTenantIdRecipeUserPasswordResetMutationOptions<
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

export function getPostAppidAppIdTenantIdRecipeUserPasswordhashImportMutationKey() {
  return [
    'appid-<appId>',
    '/appid-<appId>/<tenantId>/recipe/user/passwordhash/import',
    'POST',
  ] as const
}

export function getPostAppidAppIdTenantIdRecipeUserPasswordhashImportMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['passwordhash']['import']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['passwordhash']['import']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['passwordhash']['import']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['passwordhash']['import']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdTenantIdRecipeUserPasswordhashImportMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'][
        '<tenantId>'
      ].recipe.user.passwordhash.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdTenantIdRecipeUserPasswordhashImport<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['passwordhash']['import']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['passwordhash']['import']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['passwordhash']['import']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['passwordhash']['import']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdTenantIdRecipeUserPasswordhashImportMutationOptions<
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

export function getPostAppidAppIdTenantIdRecipeUserPasswordResetTokenConsumeMutationKey() {
  return [
    'appid-<appId>',
    '/appid-<appId>/<tenantId>/recipe/user/password/reset/token/consume',
    'POST',
  ] as const
}

export function getPostAppidAppIdTenantIdRecipeUserPasswordResetTokenConsumeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['token']['consume']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['token']['consume']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['token']['consume']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['token']['consume']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdTenantIdRecipeUserPasswordResetTokenConsumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'][
        '<tenantId>'
      ].recipe.user.password.reset.token.consume.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdTenantIdRecipeUserPasswordResetTokenConsume<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['token']['consume']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['token']['consume']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['token']['consume']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['token']['consume']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostAppidAppIdTenantIdRecipeUserPasswordResetTokenConsumeMutationOptions<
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

export function getPostAppidAppIdTenantIdRecipeSigninupMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/signinup', 'POST'] as const
}

export function getPostAppidAppIdTenantIdRecipeSigninupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdTenantIdRecipeSigninupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>']['<tenantId>'].recipe.signinup.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdTenantIdRecipeSigninup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdTenantIdRecipeSigninupMutationOptions<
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

export function getAppidAppIdTenantIdRecipeUserQueryKey(
  options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/user⠀', keyArgs] as const
}

export function getAppidAppIdTenantIdRecipeUserQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdTenantIdRecipeUserQueryKey>
  >({
    queryKey: getAppidAppIdTenantIdRecipeUserQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>']['<tenantId>'].recipe['user⠀'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdTenantIdRecipeUser<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdTenantIdRecipeUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAppidAppIdTenantIdRecipeUserQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppidAppIdTenantIdRecipeUser<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdTenantIdRecipeUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAppidAppIdTenantIdRecipeUserQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAppidAppIdTenantIdRecipeUsersByEmailQueryKey(
  options: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['users']['by-email']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/users/by-email', keyArgs] as const
}

export function getAppidAppIdTenantIdRecipeUsersByEmailQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['users']['by-email']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['users']['by-email']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['users']['by-email']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['users']['by-email']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdTenantIdRecipeUsersByEmailQueryKey>
  >({
    queryKey: getAppidAppIdTenantIdRecipeUsersByEmailQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>']['<tenantId>'].recipe.users[
        'by-email'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdTenantIdRecipeUsersByEmail<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['users']['by-email']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['users']['by-email']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['users']['by-email']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdTenantIdRecipeUsersByEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['appid-<appId>']['<tenantId>']['recipe']['users']['by-email']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAppidAppIdTenantIdRecipeUsersByEmailQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppidAppIdTenantIdRecipeUsersByEmail<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['users']['by-email']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['users']['by-email']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['users']['by-email']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdTenantIdRecipeUsersByEmailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['appid-<appId>']['<tenantId>']['recipe']['users']['by-email']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAppidAppIdTenantIdRecipeUsersByEmailQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAppidAppIdTenantIdRecipeUserEmailVerifyTokenMutationKey() {
  return [
    'appid-<appId>',
    '/appid-<appId>/<tenantId>/recipe/user/email/verify/token',
    'POST',
  ] as const
}

export function getPostAppidAppIdTenantIdRecipeUserEmailVerifyTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['token']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['token']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['token']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['token']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdTenantIdRecipeUserEmailVerifyTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'][
        '<tenantId>'
      ].recipe.user.email.verify.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdTenantIdRecipeUserEmailVerifyToken<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['token']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['token']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['token']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['token']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdTenantIdRecipeUserEmailVerifyTokenMutationOptions<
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

export function getPostAppidAppIdTenantIdRecipeUserEmailVerifyTokenRemoveMutationKey() {
  return [
    'appid-<appId>',
    '/appid-<appId>/<tenantId>/recipe/user/email/verify/token/remove',
    'POST',
  ] as const
}

export function getPostAppidAppIdTenantIdRecipeUserEmailVerifyTokenRemoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['token']['remove']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['token']['remove']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['token']['remove']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['token']['remove']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdTenantIdRecipeUserEmailVerifyTokenRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'][
        '<tenantId>'
      ].recipe.user.email.verify.token.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdTenantIdRecipeUserEmailVerifyTokenRemove<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['token']['remove']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['token']['remove']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['token']['remove']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['token']['remove']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdTenantIdRecipeUserEmailVerifyTokenRemoveMutationOptions<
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

export function getPostAppidAppIdTenantIdRecipeUserEmailVerifyMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/user/email/verify', 'POST'] as const
}

export function getPostAppidAppIdTenantIdRecipeUserEmailVerifyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdTenantIdRecipeUserEmailVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'][
        '<tenantId>'
      ].recipe.user.email.verify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdTenantIdRecipeUserEmailVerify<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdTenantIdRecipeUserEmailVerifyMutationOptions<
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

export function getAppidAppIdRecipeUserEmailVerifyQueryKey(
  options?: Parameters<
    (typeof client)['appid-<appId>']['recipe']['user']['email']['verify']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/recipe/user/email/verify', keyArgs] as const
}

export function getAppidAppIdRecipeUserEmailVerifyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['email']['verify']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['email']['verify']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client)['appid-<appId>']['recipe']['user']['email']['verify']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['email']['verify']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdRecipeUserEmailVerifyQueryKey>
  >({
    queryKey: getAppidAppIdRecipeUserEmailVerifyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>'].recipe.user.email.verify.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdRecipeUserEmailVerify<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['email']['verify']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['email']['verify']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['email']['verify']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeUserEmailVerifyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['recipe']['user']['email']['verify']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAppidAppIdRecipeUserEmailVerifyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppidAppIdRecipeUserEmailVerify<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['email']['verify']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['email']['verify']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['email']['verify']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeUserEmailVerifyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['recipe']['user']['email']['verify']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAppidAppIdRecipeUserEmailVerifyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAppidAppIdRecipeUserEmailVerifyRemoveMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/user/email/verify/remove', 'POST'] as const
}

export function getPostAppidAppIdRecipeUserEmailVerifyRemoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['user']['email']['verify']['remove']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['user']['email']['verify']['remove']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['user']['email']['verify']['remove']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['user']['email']['verify']['remove']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdRecipeUserEmailVerifyRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'].recipe.user.email.verify.remove.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdRecipeUserEmailVerifyRemove<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['user']['email']['verify']['remove']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['recipe']['user']['email']['verify']['remove']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['recipe']['user']['email']['verify']['remove']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['recipe']['user']['email']['verify']['remove']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdRecipeUserEmailVerifyRemoveMutationOptions<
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

export function getAppidAppIdRecipeUserMetadataQueryKey(
  options: Parameters<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/recipe/user/metadata', keyArgs] as const
}

export function getAppidAppIdRecipeUserMetadataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdRecipeUserMetadataQueryKey>
  >({
    queryKey: getAppidAppIdRecipeUserMetadataQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>'].recipe.user.metadata.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdRecipeUserMetadata<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeUserMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAppidAppIdRecipeUserMetadataQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppidAppIdRecipeUserMetadata<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeUserMetadataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAppidAppIdRecipeUserMetadataQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAppidAppIdRecipeUserMetadataMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/user/metadata', 'PUT'] as const
}

export function getPutAppidAppIdRecipeUserMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['put']>[0]
      options?: Parameters<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAppidAppIdRecipeUserMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'].recipe.user.metadata.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAppidAppIdRecipeUserMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['put']>[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['recipe']['user']['metadata']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAppidAppIdRecipeUserMetadataMutationOptions<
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

export function getPostAppidAppIdRecipeUserMetadataRemoveMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/user/metadata/remove', 'POST'] as const
}

export function getPostAppidAppIdRecipeUserMetadataRemoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['remove']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['user']['metadata']['remove']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['user']['metadata']['remove']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdRecipeUserMetadataRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'].recipe.user.metadata.remove.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdRecipeUserMetadataRemove<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['recipe']['user']['metadata']['remove']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['recipe']['user']['metadata']['remove']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['recipe']['user']['metadata']['remove']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdRecipeUserMetadataRemoveMutationOptions<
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

export function getPutAppidAppIdTenantIdRecipeUserRoleMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/user/role', 'PUT'] as const
}

export function getPutAppidAppIdTenantIdRecipeUserRoleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['role']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['role']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['role']['put']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['role']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAppidAppIdTenantIdRecipeUserRoleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>']['<tenantId>'].recipe.user.role.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutAppidAppIdTenantIdRecipeUserRole<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['role']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['role']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['role']['put']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['role']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAppidAppIdTenantIdRecipeUserRoleMutationOptions<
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

export function getPostAppidAppIdTenantIdRecipeUserRoleRemoveMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/user/role/remove', 'POST'] as const
}

export function getPostAppidAppIdTenantIdRecipeUserRoleRemoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['role']['remove']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['role']['remove']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['role']['remove']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['role']['remove']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdTenantIdRecipeUserRoleRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'][
        '<tenantId>'
      ].recipe.user.role.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdTenantIdRecipeUserRoleRemove<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['role']['remove']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['role']['remove']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['role']['remove']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['role']['remove']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdTenantIdRecipeUserRoleRemoveMutationOptions<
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

export function getAppidAppIdTenantIdRecipeUserRolesQueryKey(
  options: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['roles']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/user/roles', keyArgs] as const
}

export function getAppidAppIdTenantIdRecipeUserRolesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['roles']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['roles']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['roles']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['roles']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdTenantIdRecipeUserRolesQueryKey>
  >({
    queryKey: getAppidAppIdTenantIdRecipeUserRolesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>']['<tenantId>'].recipe.user.roles.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdTenantIdRecipeUserRoles<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['roles']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['roles']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['roles']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdTenantIdRecipeUserRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['roles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAppidAppIdTenantIdRecipeUserRolesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppidAppIdTenantIdRecipeUserRoles<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['roles']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['roles']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['roles']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdTenantIdRecipeUserRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['roles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAppidAppIdTenantIdRecipeUserRolesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAppidAppIdTenantIdRecipeRoleUsersQueryKey(
  options: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['role']['users']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/role/users', keyArgs] as const
}

export function getAppidAppIdTenantIdRecipeRoleUsersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['role']['users']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['role']['users']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['role']['users']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['role']['users']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdTenantIdRecipeRoleUsersQueryKey>
  >({
    queryKey: getAppidAppIdTenantIdRecipeRoleUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>']['<tenantId>'].recipe.role.users.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdTenantIdRecipeRoleUsers<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['role']['users']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['role']['users']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['role']['users']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdTenantIdRecipeRoleUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['appid-<appId>']['<tenantId>']['recipe']['role']['users']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAppidAppIdTenantIdRecipeRoleUsersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppidAppIdTenantIdRecipeRoleUsers<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['role']['users']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['role']['users']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['role']['users']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdTenantIdRecipeRoleUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['appid-<appId>']['<tenantId>']['recipe']['role']['users']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAppidAppIdTenantIdRecipeRoleUsersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAppidAppIdRecipeRoleMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/role', 'PUT'] as const
}

export function getPutAppidAppIdRecipeRoleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['role']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['role']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['appid-<appId>']['recipe']['role']['put']>[0]
      options?: Parameters<(typeof client)['appid-<appId>']['recipe']['role']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAppidAppIdRecipeRoleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'].recipe.role.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAppidAppIdRecipeRole<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['role']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['role']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['appid-<appId>']['recipe']['role']['put']>[0]
          options?: Parameters<(typeof client)['appid-<appId>']['recipe']['role']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAppidAppIdRecipeRoleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAppidAppIdRecipeRolePermissionsQueryKey(
  options: Parameters<(typeof client)['appid-<appId>']['recipe']['role']['permissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/recipe/role/permissions', keyArgs] as const
}

export function getAppidAppIdRecipeRolePermissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['role']['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['role']['permissions']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<(typeof client)['appid-<appId>']['recipe']['role']['permissions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['role']['permissions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdRecipeRolePermissionsQueryKey>
  >({
    queryKey: getAppidAppIdRecipeRolePermissionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>'].recipe.role.permissions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdRecipeRolePermissions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['role']['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['role']['permissions']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['appid-<appId>']['recipe']['role']['permissions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeRolePermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['appid-<appId>']['recipe']['role']['permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAppidAppIdRecipeRolePermissionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppidAppIdRecipeRolePermissions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['role']['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['role']['permissions']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['appid-<appId>']['recipe']['role']['permissions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeRolePermissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['appid-<appId>']['recipe']['role']['permissions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAppidAppIdRecipeRolePermissionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAppidAppIdRecipeRolePermissionsRemoveMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/role/permissions/remove', 'POST'] as const
}

export function getPostAppidAppIdRecipeRolePermissionsRemoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['role']['permissions']['remove']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['role']['permissions']['remove']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['role']['permissions']['remove']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['role']['permissions']['remove']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdRecipeRolePermissionsRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'].recipe.role.permissions.remove.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdRecipeRolePermissionsRemove<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['role']['permissions']['remove']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['recipe']['role']['permissions']['remove']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['recipe']['role']['permissions']['remove']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['recipe']['role']['permissions']['remove']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdRecipeRolePermissionsRemoveMutationOptions<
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

export function getAppidAppIdRecipePermissionRolesQueryKey(
  options: Parameters<(typeof client)['appid-<appId>']['recipe']['permission']['roles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/recipe/permission/roles', keyArgs] as const
}

export function getAppidAppIdRecipePermissionRolesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['permission']['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['permission']['roles']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<(typeof client)['appid-<appId>']['recipe']['permission']['roles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['permission']['roles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdRecipePermissionRolesQueryKey>
  >({
    queryKey: getAppidAppIdRecipePermissionRolesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>'].recipe.permission.roles.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdRecipePermissionRoles<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['permission']['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['permission']['roles']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['appid-<appId>']['recipe']['permission']['roles']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipePermissionRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['appid-<appId>']['recipe']['permission']['roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAppidAppIdRecipePermissionRolesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppidAppIdRecipePermissionRoles<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['permission']['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['permission']['roles']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['appid-<appId>']['recipe']['permission']['roles']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipePermissionRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['appid-<appId>']['recipe']['permission']['roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAppidAppIdRecipePermissionRolesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAppidAppIdRecipeRoleRemoveMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/role/remove', 'POST'] as const
}

export function getPostAppidAppIdRecipeRoleRemoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['role']['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['role']['remove']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['appid-<appId>']['recipe']['role']['remove']['post']>[0]
      options?: Parameters<(typeof client)['appid-<appId>']['recipe']['role']['remove']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdRecipeRoleRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'].recipe.role.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdRecipeRoleRemove<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['role']['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['role']['remove']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['appid-<appId>']['recipe']['role']['remove']['post']>[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['recipe']['role']['remove']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdRecipeRoleRemoveMutationOptions<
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

export function getAppidAppIdRecipeRolesQueryKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/roles'] as const
}

export function getAppidAppIdRecipeRolesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['roles']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['appid-<appId>']['recipe']['roles']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['roles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdRecipeRolesQueryKey>
  >({
    queryKey: getAppidAppIdRecipeRolesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>'].recipe.roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdRecipeRoles<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['roles']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['roles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['recipe']['roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAppidAppIdRecipeRolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAppidAppIdRecipeRoles<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['roles']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['roles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['recipe']['roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAppidAppIdRecipeRolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAppidAppIdTenantIdRecipeSessionMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/session', 'POST'] as const
}

export function getPostAppidAppIdTenantIdRecipeSessionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdTenantIdRecipeSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>']['<tenantId>'].recipe.session.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdTenantIdRecipeSession<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdTenantIdRecipeSessionMutationOptions<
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

export function getAppidAppIdRecipeSessionQueryKey(
  options?: Parameters<(typeof client)['appid-<appId>']['recipe']['session']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/recipe/session', keyArgs] as const
}

export function getAppidAppIdRecipeSessionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['appid-<appId>']['recipe']['session']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdRecipeSessionQueryKey>
  >({
    queryKey: getAppidAppIdRecipeSessionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>'].recipe.session.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdRecipeSession<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeSessionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['recipe']['session']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAppidAppIdRecipeSessionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAppidAppIdRecipeSession<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeSessionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['recipe']['session']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAppidAppIdRecipeSessionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAppidAppIdTenantIdRecipeSessionRemoveMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/session/remove', 'POST'] as const
}

export function getPostAppidAppIdTenantIdRecipeSessionRemoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['remove']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['remove']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['remove']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['remove']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdTenantIdRecipeSessionRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'][
        '<tenantId>'
      ].recipe.session.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdTenantIdRecipeSessionRemove<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['remove']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['remove']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['remove']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['remove']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdTenantIdRecipeSessionRemoveMutationOptions<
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

export function getPostAppidAppIdRecipeSessionVerifyMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/session/verify', 'POST'] as const
}

export function getPostAppidAppIdRecipeSessionVerifyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['verify']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['verify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['appid-<appId>']['recipe']['session']['verify']['post']>[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['session']['verify']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdRecipeSessionVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'].recipe.session.verify.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdRecipeSessionVerify<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['verify']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['verify']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['recipe']['session']['verify']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['recipe']['session']['verify']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdRecipeSessionVerifyMutationOptions<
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

export function getPostAppidAppIdRecipeSessionRefreshMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/session/refresh', 'POST'] as const
}

export function getPostAppidAppIdRecipeSessionRefreshMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['refresh']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['refresh']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['appid-<appId>']['recipe']['session']['refresh']['post']>[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['session']['refresh']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdRecipeSessionRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'].recipe.session.refresh.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdRecipeSessionRefresh<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['refresh']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['refresh']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['recipe']['session']['refresh']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['recipe']['session']['refresh']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdRecipeSessionRefreshMutationOptions<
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

export function getAppidAppIdTenantIdRecipeSessionUserQueryKey(
  options?: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['user']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/session/user', keyArgs] as const
}

export function getAppidAppIdTenantIdRecipeSessionUserQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['user']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['user']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['user']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['user']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdTenantIdRecipeSessionUserQueryKey>
  >({
    queryKey: getAppidAppIdTenantIdRecipeSessionUserQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>']['<tenantId>'].recipe.session.user.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdTenantIdRecipeSessionUser<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['user']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['user']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['user']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdTenantIdRecipeSessionUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['user']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAppidAppIdTenantIdRecipeSessionUserQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppidAppIdTenantIdRecipeSessionUser<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['user']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['user']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['user']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdTenantIdRecipeSessionUserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['user']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAppidAppIdTenantIdRecipeSessionUserQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAppidAppIdRecipeSessionRegenerateMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/session/regenerate', 'POST'] as const
}

export function getPostAppidAppIdRecipeSessionRegenerateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['regenerate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['regenerate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['session']['regenerate']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['session']['regenerate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdRecipeSessionRegenerateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'].recipe.session.regenerate.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdRecipeSessionRegenerate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['regenerate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['regenerate']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['recipe']['session']['regenerate']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['recipe']['session']['regenerate']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdRecipeSessionRegenerateMutationOptions<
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

export function getAppidAppIdRecipeSessionDataQueryKey(
  options?: Parameters<(typeof client)['appid-<appId>']['recipe']['session']['data']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/recipe/session/data', keyArgs] as const
}

export function getAppidAppIdRecipeSessionDataQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['data']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client)['appid-<appId>']['recipe']['session']['data']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['data']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdRecipeSessionDataQueryKey>
  >({
    queryKey: getAppidAppIdRecipeSessionDataQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>'].recipe.session.data.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdRecipeSessionData<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['data']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['data']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeSessionDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['recipe']['session']['data']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAppidAppIdRecipeSessionDataQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppidAppIdRecipeSessionData<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['data']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['data']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeSessionDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['recipe']['session']['data']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAppidAppIdRecipeSessionDataQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAppidAppIdRecipeSessionDataMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/session/data', 'PUT'] as const
}

export function getPutAppidAppIdRecipeSessionDataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['data']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['data']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['appid-<appId>']['recipe']['session']['data']['put']>[0]
      options?: Parameters<(typeof client)['appid-<appId>']['recipe']['session']['data']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAppidAppIdRecipeSessionDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'].recipe.session.data.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAppidAppIdRecipeSessionData<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['data']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['data']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['appid-<appId>']['recipe']['session']['data']['put']>[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['recipe']['session']['data']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAppidAppIdRecipeSessionDataMutationOptions<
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

export function getPostAppidAppIdRecipeJwtMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/jwt', 'POST'] as const
}

export function getPostAppidAppIdRecipeJwtMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['jwt']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['jwt']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['appid-<appId>']['recipe']['jwt']['post']>[0]
      options?: Parameters<(typeof client)['appid-<appId>']['recipe']['jwt']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdRecipeJwtMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'].recipe.jwt.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdRecipeJwt<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['jwt']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['jwt']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['appid-<appId>']['recipe']['jwt']['post']>[0]
          options?: Parameters<(typeof client)['appid-<appId>']['recipe']['jwt']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdRecipeJwtMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAppidAppIdRecipeJwtJwksQueryKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/jwt/jwks'] as const
}

export function getAppidAppIdRecipeJwtJwksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['jwt']['jwks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['jwt']['jwks']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['appid-<appId>']['recipe']['jwt']['jwks']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['jwt']['jwks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdRecipeJwtJwksQueryKey>
  >({
    queryKey: getAppidAppIdRecipeJwtJwksQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>'].recipe.jwt.jwks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdRecipeJwtJwks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['jwt']['jwks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['jwt']['jwks']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['jwt']['jwks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeJwtJwksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['recipe']['jwt']['jwks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAppidAppIdRecipeJwtJwksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAppidAppIdRecipeJwtJwks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['jwt']['jwks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['jwt']['jwks']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['jwt']['jwks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeJwtJwksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['recipe']['jwt']['jwks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAppidAppIdRecipeJwtJwksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAppidAppIdWellKnownJwksJsonQueryKey() {
  return ['appid-<appId>', '/appid-<appId>/.well-known/jwks.json'] as const
}

export function getAppidAppIdWellKnownJwksJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['.well-known']['jwks.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['.well-known']['jwks.json']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client)['appid-<appId>']['.well-known']['jwks.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['.well-known']['jwks.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdWellKnownJwksJsonQueryKey>
  >({
    queryKey: getAppidAppIdWellKnownJwksJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>']['.well-known']['jwks.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdWellKnownJwksJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['.well-known']['jwks.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['.well-known']['jwks.json']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['.well-known']['jwks.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdWellKnownJwksJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['.well-known']['jwks.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAppidAppIdWellKnownJwksJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppidAppIdWellKnownJwksJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['.well-known']['jwks.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['.well-known']['jwks.json']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['.well-known']['jwks.json']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdWellKnownJwksJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['.well-known']['jwks.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAppidAppIdWellKnownJwksJsonQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAppidAppIdTenantIdRecipeJwtDataQueryKey(
  options?: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['jwt']['data']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/jwt/data', keyArgs] as const
}

export function getAppidAppIdTenantIdRecipeJwtDataQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['jwt']['data']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['jwt']['data']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['jwt']['data']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['jwt']['data']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdTenantIdRecipeJwtDataQueryKey>
  >({
    queryKey: getAppidAppIdTenantIdRecipeJwtDataQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>']['<tenantId>'].recipe.jwt.data.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdTenantIdRecipeJwtData<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['jwt']['data']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['jwt']['data']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['jwt']['data']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdTenantIdRecipeJwtDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['<tenantId>']['recipe']['jwt']['data']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAppidAppIdTenantIdRecipeJwtDataQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppidAppIdTenantIdRecipeJwtData<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['jwt']['data']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['jwt']['data']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['jwt']['data']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdTenantIdRecipeJwtDataQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['<tenantId>']['recipe']['jwt']['data']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAppidAppIdTenantIdRecipeJwtDataQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAppidAppIdTenantIdRecipeJwtDataMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/jwt/data', 'PUT'] as const
}

export function getPutAppidAppIdTenantIdRecipeJwtDataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['jwt']['data']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['jwt']['data']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['jwt']['data']['put']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['jwt']['data']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAppidAppIdTenantIdRecipeJwtDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>']['<tenantId>'].recipe.jwt.data.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutAppidAppIdTenantIdRecipeJwtData<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['jwt']['data']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['jwt']['data']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['jwt']['data']['put']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['jwt']['data']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAppidAppIdTenantIdRecipeJwtDataMutationOptions<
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

export function getPutAppidAppIdRecipeDashboardUserMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/dashboard/user', 'PUT'] as const
}

export function getPutAppidAppIdRecipeDashboardUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['user']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['user']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['appid-<appId>']['recipe']['dashboard']['user']['put']>[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['dashboard']['user']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAppidAppIdRecipeDashboardUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'].recipe.dashboard.user.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAppidAppIdRecipeDashboardUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['user']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['user']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['recipe']['dashboard']['user']['put']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['recipe']['dashboard']['user']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAppidAppIdRecipeDashboardUserMutationOptions<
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

export function getPostAppidAppIdRecipeDashboardUserMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/dashboard/user', 'POST'] as const
}

export function getPostAppidAppIdRecipeDashboardUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['user']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['user']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['appid-<appId>']['recipe']['dashboard']['user']['post']>[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['dashboard']['user']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdRecipeDashboardUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'].recipe.dashboard.user.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdRecipeDashboardUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['user']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['user']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['recipe']['dashboard']['user']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['recipe']['dashboard']['user']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdRecipeDashboardUserMutationOptions<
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

export function getDeleteAppidAppIdRecipeDashboardUserMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/dashboard/user', 'DELETE'] as const
}

export function getDeleteAppidAppIdRecipeDashboardUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['user']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['user']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['dashboard']['user']['delete']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['dashboard']['user']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppidAppIdRecipeDashboardUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'].recipe.dashboard.user.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppidAppIdRecipeDashboardUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['user']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['user']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client)['appid-<appId>']['recipe']['dashboard']['user']['delete']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['recipe']['dashboard']['user']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAppidAppIdRecipeDashboardUserMutationOptions<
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

export function getAppidAppIdRecipeDashboardUsersQueryKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/dashboard/users'] as const
}

export function getAppidAppIdRecipeDashboardUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['users']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<(typeof client)['appid-<appId>']['recipe']['dashboard']['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdRecipeDashboardUsersQueryKey>
  >({
    queryKey: getAppidAppIdRecipeDashboardUsersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>'].recipe.dashboard.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdRecipeDashboardUsers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['users']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['users']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeDashboardUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['recipe']['dashboard']['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAppidAppIdRecipeDashboardUsersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppidAppIdRecipeDashboardUsers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['users']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['users']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeDashboardUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['recipe']['dashboard']['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAppidAppIdRecipeDashboardUsersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAppidAppIdRecipeDashboardSessionVerifyMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/dashboard/session/verify', 'POST'] as const
}

export function getPostAppidAppIdRecipeDashboardSessionVerifyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['dashboard']['session']['verify']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['dashboard']['session']['verify']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['dashboard']['session']['verify']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['dashboard']['session']['verify']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdRecipeDashboardSessionVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'].recipe.dashboard.session.verify.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdRecipeDashboardSessionVerify<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['dashboard']['session']['verify']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['recipe']['dashboard']['session']['verify']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['recipe']['dashboard']['session']['verify']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['recipe']['dashboard']['session']['verify']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdRecipeDashboardSessionVerifyMutationOptions<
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

export function getDeleteAppidAppIdRecipeDashboardSessionMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/dashboard/session', 'DELETE'] as const
}

export function getDeleteAppidAppIdRecipeDashboardSessionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['session']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['session']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['dashboard']['session']['delete']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['dashboard']['session']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppidAppIdRecipeDashboardSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'].recipe.dashboard.session.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppidAppIdRecipeDashboardSession<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['session']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['session']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client)['appid-<appId>']['recipe']['dashboard']['session']['delete']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['recipe']['dashboard']['session']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAppidAppIdRecipeDashboardSessionMutationOptions<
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

export function getPostAppidAppIdRecipeDashboardSigninMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/dashboard/signin', 'POST'] as const
}

export function getPostAppidAppIdRecipeDashboardSigninMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['signin']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['signin']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['appid-<appId>']['recipe']['dashboard']['signin']['post']>[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['dashboard']['signin']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdRecipeDashboardSigninMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'].recipe.dashboard.signin.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdRecipeDashboardSignin<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['signin']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['signin']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['recipe']['dashboard']['signin']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['recipe']['dashboard']['signin']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdRecipeDashboardSigninMutationOptions<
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

export function getAppidAppIdRecipeDashboardUserSessionsQueryKey(
  options?: Parameters<
    (typeof client)['appid-<appId>']['recipe']['dashboard']['user']['sessions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/recipe/dashboard/user/sessions', keyArgs] as const
}

export function getAppidAppIdRecipeDashboardUserSessionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['user']['sessions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['user']['sessions']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client)['appid-<appId>']['recipe']['dashboard']['user']['sessions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['dashboard']['user']['sessions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdRecipeDashboardUserSessionsQueryKey>
  >({
    queryKey: getAppidAppIdRecipeDashboardUserSessionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>'].recipe.dashboard.user.sessions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdRecipeDashboardUserSessions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['user']['sessions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['user']['sessions']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['recipe']['dashboard']['user']['sessions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeDashboardUserSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['recipe']['dashboard']['user']['sessions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAppidAppIdRecipeDashboardUserSessionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppidAppIdRecipeDashboardUserSessions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['user']['sessions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['user']['sessions']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['recipe']['dashboard']['user']['sessions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeDashboardUserSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['recipe']['dashboard']['user']['sessions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAppidAppIdRecipeDashboardUserSessionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAppidAppIdApiversionQueryKey(
  options?: Parameters<(typeof client)['appid-<appId>']['apiversion']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/apiversion', keyArgs] as const
}

export function getAppidAppIdApiversionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['apiversion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['apiversion']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['appid-<appId>']['apiversion']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['apiversion']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdApiversionQueryKey>
  >({
    queryKey: getAppidAppIdApiversionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>'].apiversion.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdApiversion<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['apiversion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['apiversion']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['apiversion']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdApiversionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['apiversion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAppidAppIdApiversionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAppidAppIdApiversion<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['apiversion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['apiversion']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['apiversion']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdApiversionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['apiversion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAppidAppIdApiversionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getConfigQueryKey(options?: Parameters<typeof client.config.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['config', '/config', keyArgs] as const
}

export function getConfigQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(options?: Parameters<typeof client.config.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConfigQueryKey>
  >({
    queryKey: getConfigQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConfig<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConfig<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAppidAppIdTenantIdIndexQueryKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/'] as const
}

export function getAppidAppIdTenantIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdTenantIdIndexQueryKey>
  >({
    queryKey: getAppidAppIdTenantIdIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>']['<tenantId>'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdTenantIdIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdTenantIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAppidAppIdTenantIdIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAppidAppIdTenantIdIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdTenantIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAppidAppIdTenantIdIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAppidAppIdTenantIdHelloQueryKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/hello'] as const
}

export function getAppidAppIdTenantIdHelloQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['hello']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdTenantIdHelloQueryKey>
  >({
    queryKey: getAppidAppIdTenantIdHelloQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>']['<tenantId>'].hello.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdTenantIdHello<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdTenantIdHelloQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['hello']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAppidAppIdTenantIdHelloQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAppidAppIdTenantIdHello<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdTenantIdHelloQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['hello']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAppidAppIdTenantIdHelloQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutAppidAppIdTenantIdHelloMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/hello', 'PUT'] as const
}

export function getPutAppidAppIdTenantIdHelloMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['hello']['put']>[0]
      options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['hello']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAppidAppIdTenantIdHelloMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>']['<tenantId>'].hello.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAppidAppIdTenantIdHello<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['hello']['put']>[0]
          options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['hello']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAppidAppIdTenantIdHelloMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAppidAppIdTenantIdHelloMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/hello', 'POST'] as const
}

export function getPostAppidAppIdTenantIdHelloMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['hello']['post']>[0]
      options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['hello']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdTenantIdHelloMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>']['<tenantId>'].hello.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdTenantIdHello<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['hello']['post']>[0]
          options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['hello']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdTenantIdHelloMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAppidAppIdTenantIdHelloMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/hello', 'DELETE'] as const
}

export function getDeleteAppidAppIdTenantIdHelloMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['hello']['delete']>[0]
      options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['hello']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppidAppIdTenantIdHelloMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>']['<tenantId>'].hello.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppidAppIdTenantIdHello<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['hello']['delete']>[0]
          options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['hello']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAppidAppIdTenantIdHelloMutationOptions<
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

export function getAppidAppIdTelemetryQueryKey() {
  return ['appid-<appId>', '/appid-<appId>/telemetry'] as const
}

export function getAppidAppIdTelemetryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['telemetry']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['telemetry']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['appid-<appId>']['telemetry']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['telemetry']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdTelemetryQueryKey>
  >({
    queryKey: getAppidAppIdTelemetryQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>'].telemetry.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdTelemetry<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['telemetry']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['telemetry']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['telemetry']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdTelemetryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['telemetry']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAppidAppIdTelemetryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAppidAppIdTelemetry<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['telemetry']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['telemetry']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['telemetry']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdTelemetryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['telemetry']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAppidAppIdTelemetryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAppidAppIdTenantIdUsersCountQueryKey(
  options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['users']['count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/users/count', keyArgs] as const
}

export function getAppidAppIdTenantIdUsersCountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['count']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['users']['count']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['count']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdTenantIdUsersCountQueryKey>
  >({
    queryKey: getAppidAppIdTenantIdUsersCountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>']['<tenantId>'].users.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdTenantIdUsersCount<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['count']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['count']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdTenantIdUsersCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['users']['count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAppidAppIdTenantIdUsersCountQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppidAppIdTenantIdUsersCount<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['count']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['count']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['count']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdTenantIdUsersCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['users']['count']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAppidAppIdTenantIdUsersCountQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAppidAppIdUsersCountActiveQueryKey(
  options: Parameters<(typeof client)['appid-<appId>']['users']['count']['active']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/users/count/active', keyArgs] as const
}

export function getAppidAppIdUsersCountActiveQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['users']['count']['active']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['users']['count']['active']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['appid-<appId>']['users']['count']['active']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['users']['count']['active']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdUsersCountActiveQueryKey>
  >({
    queryKey: getAppidAppIdUsersCountActiveQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>'].users.count.active.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdUsersCountActive<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['users']['count']['active']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['users']['count']['active']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['users']['count']['active']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdUsersCountActiveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['appid-<appId>']['users']['count']['active']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getAppidAppIdUsersCountActiveQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAppidAppIdUsersCountActive<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['users']['count']['active']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['users']['count']['active']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['users']['count']['active']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdUsersCountActiveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['appid-<appId>']['users']['count']['active']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getAppidAppIdUsersCountActiveQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAppidAppIdTenantIdUsersQueryKey(
  options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/users', keyArgs] as const
}

export function getAppidAppIdTenantIdUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['users']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdTenantIdUsersQueryKey>
  >({
    queryKey: getAppidAppIdTenantIdUsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>']['<tenantId>'].users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdTenantIdUsers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdTenantIdUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAppidAppIdTenantIdUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAppidAppIdTenantIdUsers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdTenantIdUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAppidAppIdTenantIdUsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAppidAppIdUserRemoveMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/user/remove', 'POST'] as const
}

export function getPostAppidAppIdUserRemoveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['remove']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['remove']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['appid-<appId>']['user']['remove']['post']>[0]
      options?: Parameters<(typeof client)['appid-<appId>']['user']['remove']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdUserRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'].user.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdUserRemove<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['remove']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['remove']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['appid-<appId>']['user']['remove']['post']>[0]
          options?: Parameters<(typeof client)['appid-<appId>']['user']['remove']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdUserRemoveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAppidAppIdUserSearchTagsQueryKey() {
  return ['appid-<appId>', '/appid-<appId>/user/search/tags'] as const
}

export function getAppidAppIdUserSearchTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['search']['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['search']['tags']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['appid-<appId>']['user']['search']['tags']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['search']['tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdUserSearchTagsQueryKey>
  >({
    queryKey: getAppidAppIdUserSearchTagsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>'].user.search.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdUserSearchTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['search']['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['search']['tags']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['search']['tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdUserSearchTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['user']['search']['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAppidAppIdUserSearchTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAppidAppIdUserSearchTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['search']['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['search']['tags']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['search']['tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdUserSearchTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['user']['search']['tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAppidAppIdUserSearchTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAppidAppIdEeFeatureflagQueryKey() {
  return ['appid-<appId>', '/appid-<appId>/ee/featureflag'] as const
}

export function getAppidAppIdEeFeatureflagQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['featureflag']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['featureflag']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['appid-<appId>']['ee']['featureflag']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['featureflag']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdEeFeatureflagQueryKey>
  >({
    queryKey: getAppidAppIdEeFeatureflagQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>'].ee.featureflag.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdEeFeatureflag<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['featureflag']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['featureflag']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['featureflag']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdEeFeatureflagQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['ee']['featureflag']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAppidAppIdEeFeatureflagQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAppidAppIdEeFeatureflag<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['featureflag']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['featureflag']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['featureflag']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdEeFeatureflagQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['ee']['featureflag']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAppidAppIdEeFeatureflagQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAppidAppIdEeLicenseQueryKey() {
  return ['appid-<appId>', '/appid-<appId>/ee/license'] as const
}

export function getAppidAppIdEeLicenseQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['license']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['license']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['appid-<appId>']['ee']['license']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['license']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdEeLicenseQueryKey>
  >({
    queryKey: getAppidAppIdEeLicenseQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>'].ee.license.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdEeLicense<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['license']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['license']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['license']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdEeLicenseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['ee']['license']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAppidAppIdEeLicenseQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAppidAppIdEeLicense<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['license']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['license']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['license']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdEeLicenseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['ee']['license']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAppidAppIdEeLicenseQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutAppidAppIdEeLicenseMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/ee/license', 'PUT'] as const
}

export function getPutAppidAppIdEeLicenseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['license']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['license']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['appid-<appId>']['ee']['license']['put']>[0]
      options?: Parameters<(typeof client)['appid-<appId>']['ee']['license']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAppidAppIdEeLicenseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'].ee.license.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAppidAppIdEeLicense<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['license']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['license']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['appid-<appId>']['ee']['license']['put']>[0]
          options?: Parameters<(typeof client)['appid-<appId>']['ee']['license']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAppidAppIdEeLicenseMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAppidAppIdEeLicenseMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/ee/license', 'DELETE'] as const
}

export function getDeleteAppidAppIdEeLicenseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['license']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['license']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['appid-<appId>']['ee']['license']['delete']>[0]
      options?: Parameters<(typeof client)['appid-<appId>']['ee']['license']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAppidAppIdEeLicenseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'].ee.license.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAppidAppIdEeLicense<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['license']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['license']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client)['appid-<appId>']['ee']['license']['delete']>[0]
          options?: Parameters<(typeof client)['appid-<appId>']['ee']['license']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAppidAppIdEeLicenseMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAppidAppIdUserIdQueryKey(
  options?: Parameters<(typeof client)['appid-<appId>']['user']['id']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/user/id', keyArgs] as const
}

export function getAppidAppIdUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['id']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['id']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['appid-<appId>']['user']['id']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['id']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdUserIdQueryKey>
  >({
    queryKey: getAppidAppIdUserIdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>'].user.id.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdUserId<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['id']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['id']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['id']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['user']['id']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAppidAppIdUserIdQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAppidAppIdUserId<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['id']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['id']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['id']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['user']['id']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAppidAppIdUserIdQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAppidAppIdTenantIdUsersByAccountinfoQueryKey(
  options: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['users']['by-accountinfo']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/users/by-accountinfo', keyArgs] as const
}

export function getAppidAppIdTenantIdUsersByAccountinfoQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['by-accountinfo']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['by-accountinfo']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['users']['by-accountinfo']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['by-accountinfo']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdTenantIdUsersByAccountinfoQueryKey>
  >({
    queryKey: getAppidAppIdTenantIdUsersByAccountinfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>']['<tenantId>'].users[
        'by-accountinfo'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdTenantIdUsersByAccountinfo<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['by-accountinfo']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['by-accountinfo']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['users']['by-accountinfo']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdTenantIdUsersByAccountinfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['appid-<appId>']['<tenantId>']['users']['by-accountinfo']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAppidAppIdTenantIdUsersByAccountinfoQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppidAppIdTenantIdUsersByAccountinfo<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['by-accountinfo']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['by-accountinfo']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['users']['by-accountinfo']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdTenantIdUsersByAccountinfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['appid-<appId>']['<tenantId>']['users']['by-accountinfo']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAppidAppIdTenantIdUsersByAccountinfoQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAppidAppIdRequestsStatsQueryKey() {
  return ['appid-<appId>', '/appid-<appId>/requests/stats'] as const
}

export function getAppidAppIdRequestsStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['requests']['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['requests']['stats']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['appid-<appId>']['requests']['stats']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['requests']['stats']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdRequestsStatsQueryKey>
  >({
    queryKey: getAppidAppIdRequestsStatsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>'].requests.stats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdRequestsStats<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['requests']['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['requests']['stats']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['requests']['stats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRequestsStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['requests']['stats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAppidAppIdRequestsStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAppidAppIdRequestsStats<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['requests']['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['requests']['stats']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['requests']['stats']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRequestsStatsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['requests']['stats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAppidAppIdRequestsStatsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutRecipeMultitenancyConnectionuridomainMutationKey() {
  return ['recipe', '/recipe/multitenancy/connectionuridomain', 'PUT'] as const
}

export function getPutRecipeMultitenancyConnectionuridomainMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.recipe.multitenancy.connectionuridomain.put>[0]
      options?: Parameters<typeof client.recipe.multitenancy.connectionuridomain.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRecipeMultitenancyConnectionuridomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipe.multitenancy.connectionuridomain.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutRecipeMultitenancyConnectionuridomain<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.recipe.multitenancy.connectionuridomain.put>[0]
          options?: Parameters<typeof client.recipe.multitenancy.connectionuridomain.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRecipeMultitenancyConnectionuridomainMutationOptions<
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

export function getPutRecipeMultitenancyConnectionuridomainV2MutationKey() {
  return ['recipe', '/recipe/multitenancy/connectionuridomain/v2', 'PUT'] as const
}

export function getPutRecipeMultitenancyConnectionuridomainV2MutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.v2.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.v2.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.recipe.multitenancy.connectionuridomain.v2.put>[0]
      options?: Parameters<typeof client.recipe.multitenancy.connectionuridomain.v2.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRecipeMultitenancyConnectionuridomainV2MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipe.multitenancy.connectionuridomain.v2.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutRecipeMultitenancyConnectionuridomainV2<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.v2.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.v2.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.recipe.multitenancy.connectionuridomain.v2.put>[0]
          options?: Parameters<typeof client.recipe.multitenancy.connectionuridomain.v2.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRecipeMultitenancyConnectionuridomainV2MutationOptions<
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

export function getPostRecipeMultitenancyConnectionuridomainRemoveMutationKey() {
  return ['recipe', '/recipe/multitenancy/connectionuridomain/remove', 'POST'] as const
}

export function getPostRecipeMultitenancyConnectionuridomainRemoveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.remove.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.remove.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.recipe.multitenancy.connectionuridomain.remove.post>[0]
      options?: Parameters<typeof client.recipe.multitenancy.connectionuridomain.remove.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRecipeMultitenancyConnectionuridomainRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipe.multitenancy.connectionuridomain.remove.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostRecipeMultitenancyConnectionuridomainRemove<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.remove.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.remove.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.recipe.multitenancy.connectionuridomain.remove.post>[0]
          options?: Parameters<typeof client.recipe.multitenancy.connectionuridomain.remove.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRecipeMultitenancyConnectionuridomainRemoveMutationOptions<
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

export function getRecipeMultitenancyConnectionuridomainListQueryKey() {
  return ['recipe', '/recipe/multitenancy/connectionuridomain/list'] as const
}

export function getRecipeMultitenancyConnectionuridomainListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.list.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.recipe.multitenancy.connectionuridomain.list.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.list.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipeMultitenancyConnectionuridomainListQueryKey>
  >({
    queryKey: getRecipeMultitenancyConnectionuridomainListQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recipe.multitenancy.connectionuridomain.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRecipeMultitenancyConnectionuridomainList<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.list.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipeMultitenancyConnectionuridomainListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipe.multitenancy.connectionuridomain.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRecipeMultitenancyConnectionuridomainListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRecipeMultitenancyConnectionuridomainList<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.list.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipeMultitenancyConnectionuridomainListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipe.multitenancy.connectionuridomain.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRecipeMultitenancyConnectionuridomainListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getRecipeMultitenancyConnectionuridomainListV2QueryKey() {
  return ['recipe', '/recipe/multitenancy/connectionuridomain/list/v2'] as const
}

export function getRecipeMultitenancyConnectionuridomainListV2QueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.list.v2.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.list.v2.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.recipe.multitenancy.connectionuridomain.list.v2.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.list.v2.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipeMultitenancyConnectionuridomainListV2QueryKey>
  >({
    queryKey: getRecipeMultitenancyConnectionuridomainListV2QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recipe.multitenancy.connectionuridomain.list.v2.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRecipeMultitenancyConnectionuridomainListV2<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.list.v2.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.list.v2.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.list.v2.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipeMultitenancyConnectionuridomainListV2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipe.multitenancy.connectionuridomain.list.v2.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRecipeMultitenancyConnectionuridomainListV2QueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRecipeMultitenancyConnectionuridomainListV2<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.list.v2.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.list.v2.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.list.v2.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipeMultitenancyConnectionuridomainListV2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipe.multitenancy.connectionuridomain.list.v2.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRecipeMultitenancyConnectionuridomainListV2QueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutRecipeMultitenancyAppMutationKey() {
  return ['recipe', '/recipe/multitenancy/app', 'PUT'] as const
}

export function getPutRecipeMultitenancyAppMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.multitenancy.app.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.recipe.multitenancy.app.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.recipe.multitenancy.app.put>[0]
      options?: Parameters<typeof client.recipe.multitenancy.app.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRecipeMultitenancyAppMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipe.multitenancy.app.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRecipeMultitenancyApp<
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.multitenancy.app.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.recipe.multitenancy.app.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.recipe.multitenancy.app.put>[0]
          options?: Parameters<typeof client.recipe.multitenancy.app.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRecipeMultitenancyAppMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutRecipeMultitenancyAppV2MutationKey() {
  return ['recipe', '/recipe/multitenancy/app/v2', 'PUT'] as const
}

export function getPutRecipeMultitenancyAppV2MutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.app.v2.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.recipe.multitenancy.app.v2.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.recipe.multitenancy.app.v2.put>[0]
      options?: Parameters<typeof client.recipe.multitenancy.app.v2.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutRecipeMultitenancyAppV2MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipe.multitenancy.app.v2.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutRecipeMultitenancyAppV2<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.app.v2.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.recipe.multitenancy.app.v2.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.recipe.multitenancy.app.v2.put>[0]
          options?: Parameters<typeof client.recipe.multitenancy.app.v2.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutRecipeMultitenancyAppV2MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRecipeMultitenancyAppRemoveMutationKey() {
  return ['recipe', '/recipe/multitenancy/app/remove', 'POST'] as const
}

export function getPostRecipeMultitenancyAppRemoveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.app.remove.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.recipe.multitenancy.app.remove.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.recipe.multitenancy.app.remove.post>[0]
      options?: Parameters<typeof client.recipe.multitenancy.app.remove.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRecipeMultitenancyAppRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.recipe.multitenancy.app.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRecipeMultitenancyAppRemove<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.app.remove.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.recipe.multitenancy.app.remove.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.recipe.multitenancy.app.remove.post>[0]
          options?: Parameters<typeof client.recipe.multitenancy.app.remove.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRecipeMultitenancyAppRemoveMutationOptions<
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

export function getRecipeMultitenancyAppListQueryKey() {
  return ['recipe', '/recipe/multitenancy/app/list'] as const
}

export function getRecipeMultitenancyAppListQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipe.multitenancy.app.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.app.list.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.recipe.multitenancy.app.list.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.recipe.multitenancy.app.list.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipeMultitenancyAppListQueryKey>
  >({
    queryKey: getRecipeMultitenancyAppListQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recipe.multitenancy.app.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRecipeMultitenancyAppList<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipe.multitenancy.app.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.app.list.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.recipe.multitenancy.app.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipeMultitenancyAppListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipe.multitenancy.app.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRecipeMultitenancyAppListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRecipeMultitenancyAppList<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipe.multitenancy.app.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.app.list.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.recipe.multitenancy.app.list.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipeMultitenancyAppListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipe.multitenancy.app.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRecipeMultitenancyAppListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRecipeMultitenancyAppListV2QueryKey() {
  return ['recipe', '/recipe/multitenancy/app/list/v2'] as const
}

export function getRecipeMultitenancyAppListV2QueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipe.multitenancy.app.list.v2.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.app.list.v2.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.recipe.multitenancy.app.list.v2.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.recipe.multitenancy.app.list.v2.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRecipeMultitenancyAppListV2QueryKey>
  >({
    queryKey: getRecipeMultitenancyAppListV2QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.recipe.multitenancy.app.list.v2.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRecipeMultitenancyAppListV2<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipe.multitenancy.app.list.v2.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.app.list.v2.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.recipe.multitenancy.app.list.v2.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipeMultitenancyAppListV2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipe.multitenancy.app.list.v2.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRecipeMultitenancyAppListV2QueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRecipeMultitenancyAppListV2<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipe.multitenancy.app.list.v2.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.app.list.v2.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.recipe.multitenancy.app.list.v2.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRecipeMultitenancyAppListV2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipe.multitenancy.app.list.v2.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRecipeMultitenancyAppListV2QueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAppidAppIdRecipeMultitenancyTenantMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/multitenancy/tenant', 'PUT'] as const
}

export function getPutAppidAppIdRecipeMultitenancyTenantMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['put']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAppidAppIdRecipeMultitenancyTenantMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'].recipe.multitenancy.tenant.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutAppidAppIdRecipeMultitenancyTenant<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['put']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAppidAppIdRecipeMultitenancyTenantMutationOptions<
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

export function getPutAppidAppIdRecipeMultitenancyTenantV2MutationKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/multitenancy/tenant/v2', 'PUT'] as const
}

export function getPutAppidAppIdRecipeMultitenancyTenantV2MutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['v2']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['v2']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['v2']['put']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['v2']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAppidAppIdRecipeMultitenancyTenantV2MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'].recipe.multitenancy.tenant.v2.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutAppidAppIdRecipeMultitenancyTenantV2<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['v2']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['v2']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['v2']['put']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['v2']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAppidAppIdRecipeMultitenancyTenantV2MutationOptions<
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

export function getAppidAppIdTenantIdRecipeMultitenancyTenantQueryKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant'] as const
}

export function getAppidAppIdTenantIdRecipeMultitenancyTenantQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['get']
      >
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdTenantIdRecipeMultitenancyTenantQueryKey>
  >({
    queryKey: getAppidAppIdTenantIdRecipeMultitenancyTenantQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>'][
        '<tenantId>'
      ].recipe.multitenancy.tenant.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdTenantIdRecipeMultitenancyTenant<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['get']
      >
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdTenantIdRecipeMultitenancyTenantQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAppidAppIdTenantIdRecipeMultitenancyTenantQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppidAppIdTenantIdRecipeMultitenancyTenant<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['get']
      >
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdTenantIdRecipeMultitenancyTenantQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAppidAppIdTenantIdRecipeMultitenancyTenantQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAppidAppIdTenantIdRecipeMultitenancyTenantV2QueryKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant/v2'] as const
}

export function getAppidAppIdTenantIdRecipeMultitenancyTenantV2QueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['v2']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['v2']['get']
      >
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['v2']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['v2']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdTenantIdRecipeMultitenancyTenantV2QueryKey>
  >({
    queryKey: getAppidAppIdTenantIdRecipeMultitenancyTenantV2QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>'][
        '<tenantId>'
      ].recipe.multitenancy.tenant.v2.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdTenantIdRecipeMultitenancyTenantV2<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['v2']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['v2']['get']
      >
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['v2']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdTenantIdRecipeMultitenancyTenantV2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['v2']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAppidAppIdTenantIdRecipeMultitenancyTenantV2QueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppidAppIdTenantIdRecipeMultitenancyTenantV2<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['v2']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['v2']['get']
      >
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['v2']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdTenantIdRecipeMultitenancyTenantV2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['v2']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAppidAppIdTenantIdRecipeMultitenancyTenantV2QueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAppidAppIdTenantIdRecipeDashboardTenantCoreConfigQueryKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/dashboard/tenant/core-config'] as const
}

export function getAppidAppIdTenantIdRecipeDashboardTenantCoreConfigQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['dashboard']['tenant']['core-config']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['dashboard']['tenant']['core-config']['get']
      >
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['dashboard']['tenant']['core-config']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['dashboard']['tenant']['core-config']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdTenantIdRecipeDashboardTenantCoreConfigQueryKey>
  >({
    queryKey: getAppidAppIdTenantIdRecipeDashboardTenantCoreConfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>']['<tenantId>'].recipe.dashboard.tenant[
        'core-config'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdTenantIdRecipeDashboardTenantCoreConfig<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['dashboard']['tenant']['core-config']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['dashboard']['tenant']['core-config']['get']
      >
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['dashboard']['tenant']['core-config']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdTenantIdRecipeDashboardTenantCoreConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['<tenantId>']['recipe']['dashboard']['tenant']['core-config']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAppidAppIdTenantIdRecipeDashboardTenantCoreConfigQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppidAppIdTenantIdRecipeDashboardTenantCoreConfig<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['dashboard']['tenant']['core-config']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['dashboard']['tenant']['core-config']['get']
      >
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['dashboard']['tenant']['core-config']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdTenantIdRecipeDashboardTenantCoreConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['<tenantId>']['recipe']['dashboard']['tenant']['core-config']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAppidAppIdTenantIdRecipeDashboardTenantCoreConfigQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAppidAppIdRecipeMultitenancyTenantRemoveMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/multitenancy/tenant/remove', 'POST'] as const
}

export function getPostAppidAppIdRecipeMultitenancyTenantRemoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['remove']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['remove']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['remove']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['remove']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdRecipeMultitenancyTenantRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'].recipe.multitenancy.tenant.remove.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdRecipeMultitenancyTenantRemove<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['remove']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['remove']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['remove']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['remove']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdRecipeMultitenancyTenantRemoveMutationOptions<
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

export function getAppidAppIdRecipeMultitenancyTenantListQueryKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/multitenancy/tenant/list'] as const
}

export function getAppidAppIdRecipeMultitenancyTenantListQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['get']
      >
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdRecipeMultitenancyTenantListQueryKey>
  >({
    queryKey: getAppidAppIdRecipeMultitenancyTenantListQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>'].recipe.multitenancy.tenant.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdRecipeMultitenancyTenantList<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['get']
      >
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeMultitenancyTenantListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAppidAppIdRecipeMultitenancyTenantListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppidAppIdRecipeMultitenancyTenantList<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['get']
      >
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeMultitenancyTenantListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAppidAppIdRecipeMultitenancyTenantListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAppidAppIdRecipeMultitenancyTenantListV2QueryKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/multitenancy/tenant/list/v2'] as const
}

export function getAppidAppIdRecipeMultitenancyTenantListV2QueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['v2']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['v2']['get']
      >
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['v2']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['v2']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdRecipeMultitenancyTenantListV2QueryKey>
  >({
    queryKey: getAppidAppIdRecipeMultitenancyTenantListV2QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>'].recipe.multitenancy.tenant.list.v2.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdRecipeMultitenancyTenantListV2<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['v2']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['v2']['get']
      >
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['v2']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeMultitenancyTenantListV2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['v2']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAppidAppIdRecipeMultitenancyTenantListV2QueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppidAppIdRecipeMultitenancyTenantListV2<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['v2']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['v2']['get']
      >
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['v2']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeMultitenancyTenantListV2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['v2']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAppidAppIdRecipeMultitenancyTenantListV2QueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAppidAppIdTenantIdRecipeMultitenancyConfigThirdpartyMutationKey() {
  return [
    'appid-<appId>',
    '/appid-<appId>/<tenantId>/recipe/multitenancy/config/thirdparty',
    'PUT',
  ] as const
}

export function getPutAppidAppIdTenantIdRecipeMultitenancyConfigThirdpartyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['config']['thirdparty']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['config']['thirdparty']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['config']['thirdparty']['put']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['config']['thirdparty']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAppidAppIdTenantIdRecipeMultitenancyConfigThirdpartyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'][
        '<tenantId>'
      ].recipe.multitenancy.config.thirdparty.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAppidAppIdTenantIdRecipeMultitenancyConfigThirdparty<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['config']['thirdparty']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['config']['thirdparty']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['config']['thirdparty']['put']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['config']['thirdparty']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutAppidAppIdTenantIdRecipeMultitenancyConfigThirdpartyMutationOptions<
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

export function getPostAppidAppIdTenantIdRecipeMultitenancyConfigThirdpartyRemoveMutationKey() {
  return [
    'appid-<appId>',
    '/appid-<appId>/<tenantId>/recipe/multitenancy/config/thirdparty/remove',
    'POST',
  ] as const
}

export function getPostAppidAppIdTenantIdRecipeMultitenancyConfigThirdpartyRemoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['config']['thirdparty']['remove']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['config']['thirdparty']['remove']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['config']['thirdparty']['remove']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['config']['thirdparty']['remove']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdTenantIdRecipeMultitenancyConfigThirdpartyRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'][
        '<tenantId>'
      ].recipe.multitenancy.config.thirdparty.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdTenantIdRecipeMultitenancyConfigThirdpartyRemove<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['config']['thirdparty']['remove']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['config']['thirdparty']['remove']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['config']['thirdparty']['remove']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['config']['thirdparty']['remove']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostAppidAppIdTenantIdRecipeMultitenancyConfigThirdpartyRemoveMutationOptions<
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

export function getPostAppidAppIdTenantIdRecipeMultitenancyTenantUserMutationKey() {
  return [
    'appid-<appId>',
    '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant/user',
    'POST',
  ] as const
}

export function getPostAppidAppIdTenantIdRecipeMultitenancyTenantUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['user']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['user']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['user']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['user']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdTenantIdRecipeMultitenancyTenantUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'][
        '<tenantId>'
      ].recipe.multitenancy.tenant.user.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdTenantIdRecipeMultitenancyTenantUser<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['user']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['user']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['user']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['user']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdTenantIdRecipeMultitenancyTenantUserMutationOptions<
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

export function getPostAppidAppIdTenantIdRecipeMultitenancyTenantUserRemoveMutationKey() {
  return [
    'appid-<appId>',
    '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant/user/remove',
    'POST',
  ] as const
}

export function getPostAppidAppIdTenantIdRecipeMultitenancyTenantUserRemoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['user']['remove']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['user']['remove']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['user']['remove']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['user']['remove']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdTenantIdRecipeMultitenancyTenantUserRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'][
        '<tenantId>'
      ].recipe.multitenancy.tenant.user.remove.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdTenantIdRecipeMultitenancyTenantUserRemove<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['user']['remove']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['user']['remove']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['user']['remove']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['user']['remove']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostAppidAppIdTenantIdRecipeMultitenancyTenantUserRemoveMutationOptions<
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

export function getAppidAppIdRecipeOauthClientsQueryKey(
  options: Parameters<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/recipe/oauth/clients', keyArgs] as const
}

export function getAppidAppIdRecipeOauthClientsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdRecipeOauthClientsQueryKey>
  >({
    queryKey: getAppidAppIdRecipeOauthClientsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>'].recipe.oauth.clients.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdRecipeOauthClients<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeOauthClientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAppidAppIdRecipeOauthClientsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppidAppIdRecipeOauthClients<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeOauthClientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAppidAppIdRecipeOauthClientsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAppidAppIdRecipeOauthClientsMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/oauth/clients', 'PUT'] as const
}

export function getPutAppidAppIdRecipeOauthClientsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['put']>[0]
      options?: Parameters<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAppidAppIdRecipeOauthClientsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'].recipe.oauth.clients.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAppidAppIdRecipeOauthClients<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['put']>[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['recipe']['oauth']['clients']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAppidAppIdRecipeOauthClientsMutationOptions<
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

export function getPostAppidAppIdRecipeOauthClientsMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/oauth/clients', 'POST'] as const
}

export function getPostAppidAppIdRecipeOauthClientsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['post']>[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['clients']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdRecipeOauthClientsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'].recipe.oauth.clients.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdRecipeOauthClients<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['recipe']['oauth']['clients']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['recipe']['oauth']['clients']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdRecipeOauthClientsMutationOptions<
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

export function getAppidAppIdRecipeOauthClientsListQueryKey(
  options?: Parameters<
    (typeof client)['appid-<appId>']['recipe']['oauth']['clients']['list']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/recipe/oauth/clients/list', keyArgs] as const
}

export function getAppidAppIdRecipeOauthClientsListQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['list']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['list']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client)['appid-<appId>']['recipe']['oauth']['clients']['list']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['list']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdRecipeOauthClientsListQueryKey>
  >({
    queryKey: getAppidAppIdRecipeOauthClientsListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>'].recipe.oauth.clients.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdRecipeOauthClientsList<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['list']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['list']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['recipe']['oauth']['clients']['list']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeOauthClientsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['recipe']['oauth']['clients']['list']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAppidAppIdRecipeOauthClientsListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppidAppIdRecipeOauthClientsList<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['list']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['list']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['recipe']['oauth']['clients']['list']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeOauthClientsListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['recipe']['oauth']['clients']['list']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAppidAppIdRecipeOauthClientsListQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAppidAppIdRecipeOauthClientsRemoveMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/oauth/clients/remove', 'POST'] as const
}

export function getPostAppidAppIdRecipeOauthClientsRemoveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['remove']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['clients']['remove']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['clients']['remove']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdRecipeOauthClientsRemoveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'].recipe.oauth.clients.remove.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdRecipeOauthClientsRemove<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['recipe']['oauth']['clients']['remove']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['recipe']['oauth']['clients']['remove']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['recipe']['oauth']['clients']['remove']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdRecipeOauthClientsRemoveMutationOptions<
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

export function getAppidAppIdRecipeOauthAuthRequestsConsentQueryKey(
  options: Parameters<
    (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/recipe/oauth/auth/requests/consent', keyArgs] as const
}

export function getAppidAppIdRecipeOauthAuthRequestsConsentQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdRecipeOauthAuthRequestsConsentQueryKey>
  >({
    queryKey: getAppidAppIdRecipeOauthAuthRequestsConsentQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>'].recipe.oauth.auth.requests.consent.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdRecipeOauthAuthRequestsConsent<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeOauthAuthRequestsConsentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAppidAppIdRecipeOauthAuthRequestsConsentQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppidAppIdRecipeOauthAuthRequestsConsent<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeOauthAuthRequestsConsentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAppidAppIdRecipeOauthAuthRequestsConsentQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAppidAppIdRecipeOauthAuthRequestsConsentAcceptMutationKey() {
  return [
    'appid-<appId>',
    '/appid-<appId>/recipe/oauth/auth/requests/consent/accept',
    'PUT',
  ] as const
}

export function getPutAppidAppIdRecipeOauthAuthRequestsConsentAcceptMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['accept']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['accept']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['accept']['put']
      >[0]
      options: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['accept']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAppidAppIdRecipeOauthAuthRequestsConsentAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        'appid-<appId>'
      ].recipe.oauth.auth.requests.consent.accept.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAppidAppIdRecipeOauthAuthRequestsConsentAccept<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['accept']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['accept']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['accept']['put']
          >[0]
          options: Parameters<
            (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['accept']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAppidAppIdRecipeOauthAuthRequestsConsentAcceptMutationOptions<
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

export function getPutAppidAppIdRecipeOauthAuthRequestsConsentRejectMutationKey() {
  return [
    'appid-<appId>',
    '/appid-<appId>/recipe/oauth/auth/requests/consent/reject',
    'PUT',
  ] as const
}

export function getPutAppidAppIdRecipeOauthAuthRequestsConsentRejectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['reject']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['reject']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['reject']['put']
      >[0]
      options: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['reject']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAppidAppIdRecipeOauthAuthRequestsConsentRejectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        'appid-<appId>'
      ].recipe.oauth.auth.requests.consent.reject.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAppidAppIdRecipeOauthAuthRequestsConsentReject<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['reject']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['reject']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['reject']['put']
          >[0]
          options: Parameters<
            (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['reject']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAppidAppIdRecipeOauthAuthRequestsConsentRejectMutationOptions<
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

export function getAppidAppIdRecipeOauthAuthRequestsLoginQueryKey(
  options: Parameters<
    (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/recipe/oauth/auth/requests/login', keyArgs] as const
}

export function getAppidAppIdRecipeOauthAuthRequestsLoginQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdRecipeOauthAuthRequestsLoginQueryKey>
  >({
    queryKey: getAppidAppIdRecipeOauthAuthRequestsLoginQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>'].recipe.oauth.auth.requests.login.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdRecipeOauthAuthRequestsLogin<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeOauthAuthRequestsLoginQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getAppidAppIdRecipeOauthAuthRequestsLoginQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppidAppIdRecipeOauthAuthRequestsLogin<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeOauthAuthRequestsLoginQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getAppidAppIdRecipeOauthAuthRequestsLoginQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAppidAppIdRecipeOauthAuthRequestsLoginAcceptMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/oauth/auth/requests/login/accept', 'PUT'] as const
}

export function getPutAppidAppIdRecipeOauthAuthRequestsLoginAcceptMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['accept']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['accept']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['accept']['put']
      >[0]
      options: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['accept']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAppidAppIdRecipeOauthAuthRequestsLoginAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        'appid-<appId>'
      ].recipe.oauth.auth.requests.login.accept.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAppidAppIdRecipeOauthAuthRequestsLoginAccept<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['accept']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['accept']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['accept']['put']
          >[0]
          options: Parameters<
            (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['accept']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAppidAppIdRecipeOauthAuthRequestsLoginAcceptMutationOptions<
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

export function getPutAppidAppIdRecipeOauthAuthRequestsLoginRejectMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/oauth/auth/requests/login/reject', 'PUT'] as const
}

export function getPutAppidAppIdRecipeOauthAuthRequestsLoginRejectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['reject']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['reject']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['reject']['put']
      >[0]
      options: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['reject']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAppidAppIdRecipeOauthAuthRequestsLoginRejectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        'appid-<appId>'
      ].recipe.oauth.auth.requests.login.reject.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAppidAppIdRecipeOauthAuthRequestsLoginReject<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['reject']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['reject']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['reject']['put']
          >[0]
          options: Parameters<
            (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['reject']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAppidAppIdRecipeOauthAuthRequestsLoginRejectMutationOptions<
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

export function getPutAppidAppIdRecipeOauthAuthRequestsLogoutAcceptMutationKey() {
  return [
    'appid-<appId>',
    '/appid-<appId>/recipe/oauth/auth/requests/logout/accept',
    'PUT',
  ] as const
}

export function getPutAppidAppIdRecipeOauthAuthRequestsLogoutAcceptMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['logout']['accept']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['logout']['accept']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['logout']['accept']['put']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['logout']['accept']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAppidAppIdRecipeOauthAuthRequestsLogoutAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        'appid-<appId>'
      ].recipe.oauth.auth.requests.logout.accept.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAppidAppIdRecipeOauthAuthRequestsLogoutAccept<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['logout']['accept']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['logout']['accept']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['logout']['accept']['put']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['logout']['accept']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAppidAppIdRecipeOauthAuthRequestsLogoutAcceptMutationOptions<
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

export function getPutAppidAppIdRecipeOauthAuthRequestsLogoutRejectMutationKey() {
  return [
    'appid-<appId>',
    '/appid-<appId>/recipe/oauth/auth/requests/logout/reject',
    'PUT',
  ] as const
}

export function getPutAppidAppIdRecipeOauthAuthRequestsLogoutRejectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['logout']['reject']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['logout']['reject']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['logout']['reject']['put']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['logout']['reject']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAppidAppIdRecipeOauthAuthRequestsLogoutRejectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        'appid-<appId>'
      ].recipe.oauth.auth.requests.logout.reject.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAppidAppIdRecipeOauthAuthRequestsLogoutReject<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['logout']['reject']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['logout']['reject']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['logout']['reject']['put']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['logout']['reject']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutAppidAppIdRecipeOauthAuthRequestsLogoutRejectMutationOptions<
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

export function getPostAppidAppIdRecipeOauthSessionRevokeMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/oauth/session/revoke', 'POST'] as const
}

export function getPostAppidAppIdRecipeOauthSessionRevokeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['session']['revoke']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['session']['revoke']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['session']['revoke']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['session']['revoke']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdRecipeOauthSessionRevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'].recipe.oauth.session.revoke.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdRecipeOauthSessionRevoke<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['session']['revoke']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['recipe']['oauth']['session']['revoke']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['recipe']['oauth']['session']['revoke']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['recipe']['oauth']['session']['revoke']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdRecipeOauthSessionRevokeMutationOptions<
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

export function getPostAppidAppIdRecipeOauthTokenRevokeMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/oauth/token/revoke', 'POST'] as const
}

export function getPostAppidAppIdRecipeOauthTokenRevokeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['token']['revoke']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['token']['revoke']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['token']['revoke']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['token']['revoke']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdRecipeOauthTokenRevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'].recipe.oauth.token.revoke.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdRecipeOauthTokenRevoke<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['token']['revoke']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['recipe']['oauth']['token']['revoke']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['recipe']['oauth']['token']['revoke']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['recipe']['oauth']['token']['revoke']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdRecipeOauthTokenRevokeMutationOptions<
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

export function getPostAppidAppIdRecipeOauthTokensRevokeMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/oauth/tokens/revoke', 'POST'] as const
}

export function getPostAppidAppIdRecipeOauthTokensRevokeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['tokens']['revoke']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['tokens']['revoke']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['tokens']['revoke']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['tokens']['revoke']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdRecipeOauthTokensRevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'].recipe.oauth.tokens.revoke.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdRecipeOauthTokensRevoke<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['tokens']['revoke']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['recipe']['oauth']['tokens']['revoke']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['recipe']['oauth']['tokens']['revoke']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['recipe']['oauth']['tokens']['revoke']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdRecipeOauthTokensRevokeMutationOptions<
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

export function getAppidAppIdRecipeOauthAuthQueryKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/oauth/auth'] as const
}

export function getAppidAppIdRecipeOauthAuthQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['auth']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['auth']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client)['appid-<appId>']['recipe']['oauth']['auth']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['auth']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdRecipeOauthAuthQueryKey>
  >({
    queryKey: getAppidAppIdRecipeOauthAuthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>'].recipe.oauth.auth.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdRecipeOauthAuth<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['auth']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['auth']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['auth']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeOauthAuthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['recipe']['oauth']['auth']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAppidAppIdRecipeOauthAuthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAppidAppIdRecipeOauthAuth<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['auth']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['auth']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['auth']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeOauthAuthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['recipe']['oauth']['auth']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAppidAppIdRecipeOauthAuthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostAppidAppIdRecipeOauthTokenMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/oauth/token', 'POST'] as const
}

export function getPostAppidAppIdRecipeOauthTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['token']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['token']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['appid-<appId>']['recipe']['oauth']['token']['post']>[0]
      options?: Parameters<(typeof client)['appid-<appId>']['recipe']['oauth']['token']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdRecipeOauthTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'].recipe.oauth.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdRecipeOauthToken<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['token']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['token']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['appid-<appId>']['recipe']['oauth']['token']['post']>[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['recipe']['oauth']['token']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdRecipeOauthTokenMutationOptions<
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

export function getAppidAppIdRecipeOauthSessionsLogoutQueryKey(
  options?: Parameters<
    (typeof client)['appid-<appId>']['recipe']['oauth']['sessions']['logout']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/recipe/oauth/sessions/logout', keyArgs] as const
}

export function getAppidAppIdRecipeOauthSessionsLogoutQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['sessions']['logout']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['sessions']['logout']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client)['appid-<appId>']['recipe']['oauth']['sessions']['logout']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['sessions']['logout']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAppidAppIdRecipeOauthSessionsLogoutQueryKey>
  >({
    queryKey: getAppidAppIdRecipeOauthSessionsLogoutQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['appid-<appId>'].recipe.oauth.sessions.logout.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAppidAppIdRecipeOauthSessionsLogout<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['sessions']['logout']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['sessions']['logout']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['recipe']['oauth']['sessions']['logout']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeOauthSessionsLogoutQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['recipe']['oauth']['sessions']['logout']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAppidAppIdRecipeOauthSessionsLogoutQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAppidAppIdRecipeOauthSessionsLogout<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['sessions']['logout']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['sessions']['logout']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['appid-<appId>']['recipe']['oauth']['sessions']['logout']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAppidAppIdRecipeOauthSessionsLogoutQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['recipe']['oauth']['sessions']['logout']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAppidAppIdRecipeOauthSessionsLogoutQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAppidAppIdRecipeOauthIntrospectMutationKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/oauth/introspect', 'POST'] as const
}

export function getPostAppidAppIdRecipeOauthIntrospectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['introspect']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['introspect']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['appid-<appId>']['recipe']['oauth']['introspect']['post']>[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['introspect']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppidAppIdRecipeOauthIntrospectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['appid-<appId>'].recipe.oauth.introspect.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostAppidAppIdRecipeOauthIntrospect<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['introspect']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['introspect']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['appid-<appId>']['recipe']['oauth']['introspect']['post']
          >[0]
          options?: Parameters<
            (typeof client)['appid-<appId>']['recipe']['oauth']['introspect']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAppidAppIdRecipeOauthIntrospectMutationOptions<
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
