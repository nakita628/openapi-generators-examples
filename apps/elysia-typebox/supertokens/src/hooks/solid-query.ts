import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createAppidAppIdRecipeAccountlinkingUserPrimaryCheck<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['primary']['check']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAppidAppIdRecipeAccountlinkingUserPrimaryCheckQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createAppidAppIdRecipeAccountlinkingUserLinkCheck<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['link']['check']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAppidAppIdRecipeAccountlinkingUserLinkCheckQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostAppidAppIdRecipeAccountlinkingUserPrimary<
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
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdRecipeAccountlinkingUserPrimaryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppidAppIdRecipeAccountlinkingUserLink<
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
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdRecipeAccountlinkingUserLinkMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppidAppIdRecipeAccountlinkingUserUnlink<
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
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdRecipeAccountlinkingUserUnlinkMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutAppidAppIdRecipeTotpDevice<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['totp']['device']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['appid-<appId>']['recipe']['totp']['device']['put']>
            >,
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAppidAppIdRecipeTotpDeviceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppidAppIdRecipeTotpDevice<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['totp']['device']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['appid-<appId>']['recipe']['totp']['device']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['totp']['device']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['totp']['device']['post']
            >[1]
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
    const mutationDefaults = getPostAppidAppIdRecipeTotpDeviceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAppidAppIdRecipeTotpDeviceList<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['appid-<appId>']['recipe']['totp']['device']['list']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppidAppIdRecipeTotpDeviceListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['appid-<appId>']['recipe']['totp']['device']['list']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAppidAppIdRecipeTotpDeviceListQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostRecipeTotpDeviceImport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.totp.device.import.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRecipeTotpDeviceImportMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppidAppIdRecipeTotpDeviceRemove<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['totp']['device']['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdRecipeTotpDeviceRemoveMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppidAppIdTenantIdRecipeTotpVerify<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['totp']['verify']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdTenantIdRecipeTotpVerifyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppidAppIdTenantIdRecipeTotpDeviceVerify<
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
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdTenantIdRecipeTotpDeviceVerifyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAppidAppIdRecipeUseridMap<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['userid']['map']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppidAppIdRecipeUseridMapQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['appid-<appId>']['recipe']['userid']['map']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAppidAppIdRecipeUseridMapQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAppidAppIdRecipeUseridMap<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['userid']['map']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['appid-<appId>']['recipe']['userid']['map']['post']>
            >,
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdRecipeUseridMapMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppidAppIdRecipeUseridMapRemove<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['userid']['map']['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdRecipeUseridMapRemoveMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutAppidAppIdRecipeUseridExternalUserIdInfo<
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
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAppidAppIdRecipeUseridExternalUserIdInfoMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppidAppIdTenantIdRecipeSigninupCodeCheck<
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
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdTenantIdRecipeSigninupCodeCheckMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppidAppIdTenantIdRecipeSigninupCodeConsume<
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
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdTenantIdRecipeSigninupCodeConsumeMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppidAppIdTenantIdRecipeSigninupCode<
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
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdTenantIdRecipeSigninupCodeMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppidAppIdTenantIdRecipeSigninupCodeRemove<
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
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdTenantIdRecipeSigninupCodeRemoveMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAppidAppIdTenantIdRecipeSigninupCodes<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['codes']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppidAppIdTenantIdRecipeSigninupCodesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostAppidAppIdTenantIdRecipeSigninupCodesRemove<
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
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdTenantIdRecipeSigninupCodesRemoveMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAppidAppIdTenantIdRecipeUser<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppidAppIdTenantIdRecipeUserQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppidAppIdTenantIdRecipeUserQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutAppidAppIdTenantIdRecipeUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAppidAppIdTenantIdRecipeUserMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppidAppIdTenantIdRecipeSignin<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['signin']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdTenantIdRecipeSigninMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppidAppIdTenantIdRecipeSignup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['signup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdTenantIdRecipeSignupMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAppidAppIdTenantIdRecipeUser<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppidAppIdTenantIdRecipeUserQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppidAppIdTenantIdRecipeUserQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutAppidAppIdTenantIdRecipeUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAppidAppIdTenantIdRecipeUserMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppidAppIdTenantIdRecipeUserPasswordResetToken<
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
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdTenantIdRecipeUserPasswordResetTokenMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppidAppIdTenantIdRecipeUserPasswordReset<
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
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdTenantIdRecipeUserPasswordResetMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppidAppIdTenantIdRecipeUserPasswordhashImport<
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
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdTenantIdRecipeUserPasswordhashImportMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppidAppIdTenantIdRecipeUserPasswordResetTokenConsume<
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
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostAppidAppIdTenantIdRecipeUserPasswordResetTokenConsumeMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppidAppIdTenantIdRecipeSigninup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['post']
              >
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdTenantIdRecipeSigninupMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAppidAppIdTenantIdRecipeUser<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppidAppIdTenantIdRecipeUserQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppidAppIdTenantIdRecipeUserQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAppidAppIdTenantIdRecipeUsersByEmail<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['appid-<appId>']['<tenantId>']['recipe']['users']['by-email']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAppidAppIdTenantIdRecipeUsersByEmailQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostAppidAppIdTenantIdRecipeUserEmailVerifyToken<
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
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdTenantIdRecipeUserEmailVerifyTokenMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppidAppIdTenantIdRecipeUserEmailVerifyTokenRemove<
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
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostAppidAppIdTenantIdRecipeUserEmailVerifyTokenRemoveMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppidAppIdTenantIdRecipeUserEmailVerify<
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
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdTenantIdRecipeUserEmailVerifyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAppidAppIdRecipeUserEmailVerify<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['appid-<appId>']['recipe']['user']['email']['verify']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppidAppIdRecipeUserEmailVerifyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['recipe']['user']['email']['verify']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppidAppIdRecipeUserEmailVerifyQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostAppidAppIdRecipeUserEmailVerifyRemove<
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
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdRecipeUserEmailVerifyRemoveMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAppidAppIdRecipeUserMetadata<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppidAppIdRecipeUserMetadataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAppidAppIdRecipeUserMetadataQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutAppidAppIdRecipeUserMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['user']['metadata']['put']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['user']['metadata']['put']
            >[1]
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
    const mutationDefaults = getPutAppidAppIdRecipeUserMetadataMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppidAppIdRecipeUserMetadataRemove<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdRecipeUserMetadataRemoveMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutAppidAppIdTenantIdRecipeUserRole<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['role']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAppidAppIdTenantIdRecipeUserRoleMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppidAppIdTenantIdRecipeUserRoleRemove<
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
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdTenantIdRecipeUserRoleRemoveMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAppidAppIdTenantIdRecipeUserRoles<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['roles']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAppidAppIdTenantIdRecipeUserRolesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAppidAppIdTenantIdRecipeRoleUsers<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['appid-<appId>']['<tenantId>']['recipe']['role']['users']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAppidAppIdTenantIdRecipeRoleUsersQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutAppidAppIdRecipeRole<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['role']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAppidAppIdRecipeRoleMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAppidAppIdRecipeRolePermissions<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['appid-<appId>']['recipe']['role']['permissions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppidAppIdRecipeRolePermissionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['appid-<appId>']['recipe']['role']['permissions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAppidAppIdRecipeRolePermissionsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostAppidAppIdRecipeRolePermissionsRemove<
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
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdRecipeRolePermissionsRemoveMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAppidAppIdRecipePermissionRoles<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['appid-<appId>']['recipe']['permission']['roles']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppidAppIdRecipePermissionRolesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['appid-<appId>']['recipe']['permission']['roles']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAppidAppIdRecipePermissionRolesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostAppidAppIdRecipeRoleRemove<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['role']['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['appid-<appId>']['recipe']['role']['remove']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['role']['remove']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['role']['remove']['post']
            >[1]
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
    const mutationDefaults = getPostAppidAppIdRecipeRoleRemoveMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAppidAppIdRecipeRoles<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['roles']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['roles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppidAppIdRecipeRolesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['recipe']['roles']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppidAppIdRecipeRolesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAppidAppIdTenantIdRecipeSession<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['post']
              >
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdTenantIdRecipeSessionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAppidAppIdRecipeSession<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppidAppIdRecipeSessionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['recipe']['session']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppidAppIdRecipeSessionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAppidAppIdTenantIdRecipeSessionRemove<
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
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdTenantIdRecipeSessionRemoveMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppidAppIdRecipeSessionVerify<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['verify']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdRecipeSessionVerifyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppidAppIdRecipeSessionRefresh<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['refresh']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdRecipeSessionRefreshMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAppidAppIdTenantIdRecipeSessionUser<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['user']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppidAppIdTenantIdRecipeSessionUserQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostAppidAppIdRecipeSessionRegenerate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['regenerate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['appid-<appId>']['recipe']['session']['regenerate']['post']
              >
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdRecipeSessionRegenerateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAppidAppIdRecipeSessionData<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['data']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppidAppIdRecipeSessionDataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['recipe']['session']['data']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppidAppIdRecipeSessionDataQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPutAppidAppIdRecipeSessionData<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['data']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['data']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['session']['data']['put']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['session']['data']['put']
            >[1]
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
    const mutationDefaults = getPutAppidAppIdRecipeSessionDataMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppidAppIdRecipeJwt<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['jwt']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdRecipeJwtMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAppidAppIdRecipeJwtJwks<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['jwt']['jwks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['jwt']['jwks']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['jwt']['jwks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppidAppIdRecipeJwtJwksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['recipe']['jwt']['jwks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppidAppIdRecipeJwtJwksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createAppidAppIdWellKnownJwksJson<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['appid-<appId>']['.well-known']['jwks.json']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppidAppIdWellKnownJwksJsonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['.well-known']['jwks.json']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppidAppIdWellKnownJwksJsonQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createAppidAppIdTenantIdRecipeJwtData<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['<tenantId>']['recipe']['jwt']['data']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppidAppIdTenantIdRecipeJwtDataQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutAppidAppIdTenantIdRecipeJwtData<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['jwt']['data']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAppidAppIdTenantIdRecipeJwtDataMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutAppidAppIdRecipeDashboardUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['user']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAppidAppIdRecipeDashboardUserMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppidAppIdRecipeDashboardUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['user']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdRecipeDashboardUserMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteAppidAppIdRecipeDashboardUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['user']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAppidAppIdRecipeDashboardUserMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAppidAppIdRecipeDashboardUsers<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['users']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppidAppIdRecipeDashboardUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['recipe']['dashboard']['users']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppidAppIdRecipeDashboardUsersQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostAppidAppIdRecipeDashboardSessionVerify<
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
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdRecipeDashboardSessionVerifyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteAppidAppIdRecipeDashboardSession<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['session']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['appid-<appId>']['recipe']['dashboard']['session']['delete']
              >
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAppidAppIdRecipeDashboardSessionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppidAppIdRecipeDashboardSignin<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['signin']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdRecipeDashboardSigninMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAppidAppIdRecipeDashboardUserSessions<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['recipe']['dashboard']['user']['sessions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppidAppIdRecipeDashboardUserSessionsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAppidAppIdApiversion<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['apiversion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['apiversion']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['appid-<appId>']['apiversion']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppidAppIdApiversionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['apiversion']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppidAppIdApiversionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createConfig<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getConfigQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getConfigQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createAppidAppIdTenantIdIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppidAppIdTenantIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppidAppIdTenantIdIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createAppidAppIdTenantIdHello<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppidAppIdTenantIdHelloQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['hello']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppidAppIdTenantIdHelloQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPutAppidAppIdTenantIdHello<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAppidAppIdTenantIdHelloMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppidAppIdTenantIdHello<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdTenantIdHelloMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteAppidAppIdTenantIdHello<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['hello']['delete']>[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['hello']['delete']
            >[1]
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
    const mutationDefaults = getDeleteAppidAppIdTenantIdHelloMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAppidAppIdTelemetry<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['telemetry']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['telemetry']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['appid-<appId>']['telemetry']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppidAppIdTelemetryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['telemetry']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppidAppIdTelemetryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createAppidAppIdTenantIdUsersCount<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['count']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppidAppIdTenantIdUsersCountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['users']['count']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppidAppIdTenantIdUsersCountQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAppidAppIdUsersCountActive<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['appid-<appId>']['users']['count']['active']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppidAppIdUsersCountActiveQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['appid-<appId>']['users']['count']['active']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAppidAppIdUsersCountActiveQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createAppidAppIdTenantIdUsers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppidAppIdTenantIdUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['users']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppidAppIdTenantIdUsersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAppidAppIdUserRemove<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['remove']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdUserRemoveMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAppidAppIdUserSearchTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['search']['tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['search']['tags']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['search']['tags']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppidAppIdUserSearchTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['user']['search']['tags']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppidAppIdUserSearchTagsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createAppidAppIdEeFeatureflag<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['featureflag']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['featureflag']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['featureflag']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppidAppIdEeFeatureflagQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['ee']['featureflag']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppidAppIdEeFeatureflagQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createAppidAppIdEeLicense<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['license']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['license']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['license']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppidAppIdEeLicenseQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['ee']['license']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppidAppIdEeLicenseQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPutAppidAppIdEeLicense<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['license']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAppidAppIdEeLicenseMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteAppidAppIdEeLicense<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['license']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteAppidAppIdEeLicenseMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAppidAppIdUserId<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['id']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['id']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['id']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppidAppIdUserIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['user']['id']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppidAppIdUserIdQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createAppidAppIdTenantIdUsersByAccountinfo<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['appid-<appId>']['<tenantId>']['users']['by-accountinfo']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAppidAppIdTenantIdUsersByAccountinfoQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAppidAppIdRequestsStats<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['requests']['stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['requests']['stats']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['appid-<appId>']['requests']['stats']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppidAppIdRequestsStatsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['requests']['stats']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppidAppIdRequestsStatsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPutRecipeMultitenancyConnectionuridomain<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutRecipeMultitenancyConnectionuridomainMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutRecipeMultitenancyConnectionuridomainV2<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.v2.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutRecipeMultitenancyConnectionuridomainV2MutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostRecipeMultitenancyConnectionuridomainRemove<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.remove.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.remove.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.recipe.multitenancy.connectionuridomain.remove.post>[0]
            options?: Parameters<
              typeof client.recipe.multitenancy.connectionuridomain.remove.post
            >[1]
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
    const mutationDefaults = getPostRecipeMultitenancyConnectionuridomainRemoveMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createRecipeMultitenancyConnectionuridomainList<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.list.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRecipeMultitenancyConnectionuridomainListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipe.multitenancy.connectionuridomain.list.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRecipeMultitenancyConnectionuridomainListQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createRecipeMultitenancyConnectionuridomainListV2<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.list.v2.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.list.v2.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.list.v2.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRecipeMultitenancyConnectionuridomainListV2QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipe.multitenancy.connectionuridomain.list.v2.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRecipeMultitenancyConnectionuridomainListV2QueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutRecipeMultitenancyApp<
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.multitenancy.app.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutRecipeMultitenancyAppMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutRecipeMultitenancyAppV2<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.app.v2.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutRecipeMultitenancyAppV2MutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostRecipeMultitenancyAppRemove<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.app.remove.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRecipeMultitenancyAppRemoveMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createRecipeMultitenancyAppList<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipe.multitenancy.app.list.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.app.list.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.recipe.multitenancy.app.list.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRecipeMultitenancyAppListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipe.multitenancy.app.list.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRecipeMultitenancyAppListQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createRecipeMultitenancyAppListV2<
  TData = Extract<
    Awaited<ReturnType<typeof client.recipe.multitenancy.app.list.v2.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.app.list.v2.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.recipe.multitenancy.app.list.v2.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getRecipeMultitenancyAppListV2QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.recipe.multitenancy.app.list.v2.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getRecipeMultitenancyAppListV2QueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPutAppidAppIdRecipeMultitenancyTenant<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['put']
              >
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAppidAppIdRecipeMultitenancyTenantMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutAppidAppIdRecipeMultitenancyTenantV2<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['v2']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAppidAppIdRecipeMultitenancyTenantV2MutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAppidAppIdTenantIdRecipeMultitenancyTenant<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppidAppIdTenantIdRecipeMultitenancyTenantQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAppidAppIdTenantIdRecipeMultitenancyTenantV2<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['v2']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppidAppIdTenantIdRecipeMultitenancyTenantV2QueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAppidAppIdTenantIdRecipeDashboardTenantCoreConfig<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['<tenantId>']['recipe']['dashboard']['tenant']['core-config']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppidAppIdTenantIdRecipeDashboardTenantCoreConfigQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPostAppidAppIdRecipeMultitenancyTenantRemove<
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
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdRecipeMultitenancyTenantRemoveMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAppidAppIdRecipeMultitenancyTenantList<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppidAppIdRecipeMultitenancyTenantListQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createAppidAppIdRecipeMultitenancyTenantListV2<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['v2']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppidAppIdRecipeMultitenancyTenantListV2QueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutAppidAppIdTenantIdRecipeMultitenancyConfigThirdparty<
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
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPutAppidAppIdTenantIdRecipeMultitenancyConfigThirdpartyMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppidAppIdTenantIdRecipeMultitenancyConfigThirdpartyRemove<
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
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostAppidAppIdTenantIdRecipeMultitenancyConfigThirdpartyRemoveMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppidAppIdTenantIdRecipeMultitenancyTenantUser<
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
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdTenantIdRecipeMultitenancyTenantUserMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppidAppIdTenantIdRecipeMultitenancyTenantUserRemove<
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
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostAppidAppIdTenantIdRecipeMultitenancyTenantUserRemoveMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAppidAppIdRecipeOauthClients<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppidAppIdRecipeOauthClientsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAppidAppIdRecipeOauthClientsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutAppidAppIdRecipeOauthClients<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['oauth']['clients']['put']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['oauth']['clients']['put']
            >[1]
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
    const mutationDefaults = getPutAppidAppIdRecipeOauthClientsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppidAppIdRecipeOauthClients<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdRecipeOauthClientsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAppidAppIdRecipeOauthClientsList<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['recipe']['oauth']['clients']['list']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppidAppIdRecipeOauthClientsListQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostAppidAppIdRecipeOauthClientsRemove<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['remove']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdRecipeOauthClientsRemoveMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAppidAppIdRecipeOauthAuthRequestsConsent<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAppidAppIdRecipeOauthAuthRequestsConsentQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutAppidAppIdRecipeOauthAuthRequestsConsentAccept<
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
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAppidAppIdRecipeOauthAuthRequestsConsentAcceptMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutAppidAppIdRecipeOauthAuthRequestsConsentReject<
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
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAppidAppIdRecipeOauthAuthRequestsConsentRejectMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAppidAppIdRecipeOauthAuthRequestsLogin<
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
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getAppidAppIdRecipeOauthAuthRequestsLoginQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPutAppidAppIdRecipeOauthAuthRequestsLoginAccept<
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
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAppidAppIdRecipeOauthAuthRequestsLoginAcceptMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutAppidAppIdRecipeOauthAuthRequestsLoginReject<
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
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAppidAppIdRecipeOauthAuthRequestsLoginRejectMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutAppidAppIdRecipeOauthAuthRequestsLogoutAccept<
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
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAppidAppIdRecipeOauthAuthRequestsLogoutAcceptMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPutAppidAppIdRecipeOauthAuthRequestsLogoutReject<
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
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutAppidAppIdRecipeOauthAuthRequestsLogoutRejectMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppidAppIdRecipeOauthSessionRevoke<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['session']['revoke']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdRecipeOauthSessionRevokeMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppidAppIdRecipeOauthTokenRevoke<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['token']['revoke']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdRecipeOauthTokenRevokeMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostAppidAppIdRecipeOauthTokensRevoke<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['tokens']['revoke']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdRecipeOauthTokensRevokeMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAppidAppIdRecipeOauthAuth<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['auth']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAppidAppIdRecipeOauthAuthQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['appid-<appId>']['recipe']['oauth']['auth']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAppidAppIdRecipeOauthAuthQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostAppidAppIdRecipeOauthToken<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['token']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['token']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['oauth']['token']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['oauth']['token']['post']
            >[1]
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
    const mutationDefaults = getPostAppidAppIdRecipeOauthTokenMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createAppidAppIdRecipeOauthSessionsLogout<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['appid-<appId>']['recipe']['oauth']['sessions']['logout']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getAppidAppIdRecipeOauthSessionsLogoutQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostAppidAppIdRecipeOauthIntrospect<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['introspect']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppidAppIdRecipeOauthIntrospectMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
