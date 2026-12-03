import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getGetAppidAppIdRecipeAccountlinkingUserPrimaryCheckKey(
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

export function useGetAppidAppIdRecipeAccountlinkingUserPrimaryCheck<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['primary']['check']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['primary']['check']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['primary']['check']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeAccountlinkingUserPrimaryCheckKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['primary']['check']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>'].recipe.accountlinking.user.primary.check.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdRecipeAccountlinkingUserPrimaryCheck<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['primary']['check']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['primary']['check']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['primary']['check']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeAccountlinkingUserPrimaryCheckKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['primary']['check']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>'].recipe.accountlinking.user.primary.check.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAppidAppIdRecipeAccountlinkingUserLinkCheckKey(
  options: Parameters<
    (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['link']['check']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/recipe/accountlinking/user/link/check', keyArgs] as const
}

export function useGetAppidAppIdRecipeAccountlinkingUserLinkCheck<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['link']['check']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['link']['check']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['link']['check']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeAccountlinkingUserLinkCheckKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['link']['check']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>'].recipe.accountlinking.user.link.check.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdRecipeAccountlinkingUserLinkCheck<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['link']['check']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['link']['check']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['link']['check']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeAccountlinkingUserLinkCheckKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['link']['check']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>'].recipe.accountlinking.user.link.check.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAppidAppIdRecipeAccountlinkingUserPrimaryKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/accountlinking/user/primary', 'POST'] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['primary']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['primary']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['primary']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdRecipeAccountlinkingUserPrimaryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['primary']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['primary']['post']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['primary']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['primary']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['primary']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          'appid-<appId>'
        ].recipe.accountlinking.user.primary.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppidAppIdRecipeAccountlinkingUserLinkKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/accountlinking/user/link', 'POST'] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['link']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['link']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['link']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdRecipeAccountlinkingUserLinkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['link']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['link']['post']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['link']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['link']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['link']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'].recipe.accountlinking.user.link.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppidAppIdRecipeAccountlinkingUserUnlinkKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/accountlinking/user/unlink', 'POST'] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['unlink']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['unlink']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['unlink']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdRecipeAccountlinkingUserUnlinkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['unlink']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['unlink']['post']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['unlink']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['unlink']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['accountlinking']['user']['unlink']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          'appid-<appId>'
        ].recipe.accountlinking.user.unlink.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAppidAppIdRecipeTotpDeviceKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/totp/device', 'PUT'] as const
}

export function usePutAppidAppIdRecipeTotpDevice<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['totp']['device']['put']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['totp']['device']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['appid-<appId>']['recipe']['totp']['device']['put']>[0]
      options?: Parameters<(typeof client)['appid-<appId>']['recipe']['totp']['device']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAppidAppIdRecipeTotpDeviceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['totp']['device']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['appid-<appId>']['recipe']['totp']['device']['put']>[0]
        options?: Parameters<(typeof client)['appid-<appId>']['recipe']['totp']['device']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['appid-<appId>']['recipe']['totp']['device']['put']>[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['totp']['device']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'].recipe.totp.device.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppidAppIdRecipeTotpDeviceKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/totp/device', 'POST'] as const
}

export function usePostAppidAppIdRecipeTotpDevice<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['totp']['device']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['totp']['device']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['appid-<appId>']['recipe']['totp']['device']['post']>[0]
      options?: Parameters<(typeof client)['appid-<appId>']['recipe']['totp']['device']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdRecipeTotpDeviceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['totp']['device']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['appid-<appId>']['recipe']['totp']['device']['post']>[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['recipe']['totp']['device']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['totp']['device']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['totp']['device']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'].recipe.totp.device.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppidAppIdRecipeTotpDeviceListKey(
  options: Parameters<
    (typeof client)['appid-<appId>']['recipe']['totp']['device']['list']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/recipe/totp/device/list', keyArgs] as const
}

export function useGetAppidAppIdRecipeTotpDeviceList<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['totp']['device']['list']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['recipe']['totp']['device']['list']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['appid-<appId>']['recipe']['totp']['device']['list']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeTotpDeviceListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['appid-<appId>']['recipe']['totp']['device']['list']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>'].recipe.totp.device.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdRecipeTotpDeviceList<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['totp']['device']['list']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['recipe']['totp']['device']['list']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['appid-<appId>']['recipe']['totp']['device']['list']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeTotpDeviceListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['appid-<appId>']['recipe']['totp']['device']['list']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>'].recipe.totp.device.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRecipeTotpDeviceImportKey() {
  return ['recipe', '/recipe/totp/device/import', 'POST'] as const
}

export function usePostRecipeTotpDeviceImport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.totp.device.import.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.recipe.totp.device.import.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.recipe.totp.device.import.post>[0]
      options?: Parameters<typeof client.recipe.totp.device.import.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRecipeTotpDeviceImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.recipe.totp.device.import.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.recipe.totp.device.import.post>[0]
        options?: Parameters<typeof client.recipe.totp.device.import.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.recipe.totp.device.import.post>[0]
            options?: Parameters<typeof client.recipe.totp.device.import.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.recipe.totp.device.import.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppidAppIdRecipeTotpDeviceRemoveKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/totp/device/remove', 'POST'] as const
}

export function usePostAppidAppIdRecipeTotpDeviceRemove<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['totp']['device']['remove']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['recipe']['totp']['device']['remove']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['totp']['device']['remove']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['totp']['device']['remove']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdRecipeTotpDeviceRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['appid-<appId>']['recipe']['totp']['device']['remove']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['recipe']['totp']['device']['remove']['post']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['recipe']['totp']['device']['remove']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['totp']['device']['remove']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['totp']['device']['remove']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'].recipe.totp.device.remove.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppidAppIdTenantIdRecipeTotpVerifyKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/totp/verify', 'POST'] as const
}

export function usePostAppidAppIdTenantIdRecipeTotpVerify<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['totp']['verify']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['totp']['verify']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['totp']['verify']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['totp']['verify']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdTenantIdRecipeTotpVerifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['totp']['verify']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['totp']['verify']['post']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['totp']['verify']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['totp']['verify']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['totp']['verify']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>']['<tenantId>'].recipe.totp.verify.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppidAppIdTenantIdRecipeTotpDeviceVerifyKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/totp/device/verify', 'POST'] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['totp']['device']['verify']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['totp']['device']['verify']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['totp']['device']['verify']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdTenantIdRecipeTotpDeviceVerifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['totp']['device']['verify']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['totp']['device']['verify']['post']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['totp']['device']['verify']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['totp']['device']['verify']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['totp']['device']['verify']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'][
          '<tenantId>'
        ].recipe.totp.device.verify.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppidAppIdRecipeUseridMapKey(
  options: Parameters<(typeof client)['appid-<appId>']['recipe']['userid']['map']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/recipe/userid/map', keyArgs] as const
}

export function useGetAppidAppIdRecipeUseridMap<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['userid']['map']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['userid']['map']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['appid-<appId>']['recipe']['userid']['map']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeUseridMapKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['userid']['map']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['appid-<appId>'].recipe.userid.map.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdRecipeUseridMap<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['userid']['map']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['userid']['map']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['appid-<appId>']['recipe']['userid']['map']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeUseridMapKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['userid']['map']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['appid-<appId>'].recipe.userid.map.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAppidAppIdRecipeUseridMapKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/userid/map', 'POST'] as const
}

export function usePostAppidAppIdRecipeUseridMap<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['userid']['map']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['userid']['map']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['appid-<appId>']['recipe']['userid']['map']['post']>[0]
      options?: Parameters<(typeof client)['appid-<appId>']['recipe']['userid']['map']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdRecipeUseridMapKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['userid']['map']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['appid-<appId>']['recipe']['userid']['map']['post']>[0]
        options?: Parameters<(typeof client)['appid-<appId>']['recipe']['userid']['map']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['appid-<appId>']['recipe']['userid']['map']['post']>[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['userid']['map']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'].recipe.userid.map.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppidAppIdRecipeUseridMapRemoveKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/userid/map/remove', 'POST'] as const
}

export function usePostAppidAppIdRecipeUseridMapRemove<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['userid']['map']['remove']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['recipe']['userid']['map']['remove']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['userid']['map']['remove']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['userid']['map']['remove']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdRecipeUseridMapRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['appid-<appId>']['recipe']['userid']['map']['remove']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['recipe']['userid']['map']['remove']['post']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['recipe']['userid']['map']['remove']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['userid']['map']['remove']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['userid']['map']['remove']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'].recipe.userid.map.remove.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAppidAppIdRecipeUseridExternalUserIdInfoKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/userid/external-user-id-info', 'PUT'] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['userid']['external-user-id-info']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['userid']['external-user-id-info']['put']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['userid']['external-user-id-info']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAppidAppIdRecipeUseridExternalUserIdInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['recipe']['userid']['external-user-id-info']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['recipe']['userid']['external-user-id-info']['put']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['recipe']['userid']['external-user-id-info']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['userid']['external-user-id-info']['put']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['userid']['external-user-id-info']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'].recipe.userid[
          'external-user-id-info'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppidAppIdTenantIdRecipeSigninupCodeCheckKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/signinup/code/check', 'POST'] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['check']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['check']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['check']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdTenantIdRecipeSigninupCodeCheckKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['check']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['check']['post']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['check']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['check']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['check']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'][
          '<tenantId>'
        ].recipe.signinup.code.check.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppidAppIdTenantIdRecipeSigninupCodeConsumeKey() {
  return [
    'appid-<appId>',
    '/appid-<appId>/<tenantId>/recipe/signinup/code/consume',
    'POST',
  ] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['consume']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['consume']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['consume']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdTenantIdRecipeSigninupCodeConsumeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['consume']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['consume']['post']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['consume']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['consume']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['consume']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'][
          '<tenantId>'
        ].recipe.signinup.code.consume.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppidAppIdTenantIdRecipeSigninupCodeKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/signinup/code', 'POST'] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdTenantIdRecipeSigninupCodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['post']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'][
          '<tenantId>'
        ].recipe.signinup.code.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppidAppIdTenantIdRecipeSigninupCodeRemoveKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/signinup/code/remove', 'POST'] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['remove']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['remove']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['remove']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdTenantIdRecipeSigninupCodeRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['remove']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['remove']['post']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['remove']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['remove']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['code']['remove']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'][
          '<tenantId>'
        ].recipe.signinup.code.remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppidAppIdTenantIdRecipeSigninupCodesKey(
  options?: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['codes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/signinup/codes', keyArgs] as const
}

export function useGetAppidAppIdTenantIdRecipeSigninupCodes<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['codes']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['codes']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['codes']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdTenantIdRecipeSigninupCodesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['codes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>']['<tenantId>'].recipe.signinup.codes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdTenantIdRecipeSigninupCodes<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['codes']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['codes']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['codes']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdTenantIdRecipeSigninupCodesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['codes']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>']['<tenantId>'].recipe.signinup.codes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAppidAppIdTenantIdRecipeSigninupCodesRemoveKey() {
  return [
    'appid-<appId>',
    '/appid-<appId>/<tenantId>/recipe/signinup/codes/remove',
    'POST',
  ] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['codes']['remove']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['codes']['remove']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['codes']['remove']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdTenantIdRecipeSigninupCodesRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['codes']['remove']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['codes']['remove']['post']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['codes']['remove']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['codes']['remove']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['codes']['remove']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'][
          '<tenantId>'
        ].recipe.signinup.codes.remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppidAppIdTenantIdRecipeUserKey(
  options?: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/user⠀⠀', keyArgs] as const
}

export function useGetAppidAppIdTenantIdRecipeUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdTenantIdRecipeUserKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>']['<tenantId>'].recipe['user⠀⠀'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdTenantIdRecipeUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdTenantIdRecipeUserKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>']['<tenantId>'].recipe['user⠀⠀'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAppidAppIdTenantIdRecipeUserKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/user⠀⠀', 'PUT'] as const
}

export function usePutAppidAppIdTenantIdRecipeUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['put']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['put']>[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAppidAppIdTenantIdRecipeUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['put']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['put']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀⠀']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>']['<tenantId>'].recipe['user⠀⠀'].put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppidAppIdTenantIdRecipeSigninKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/signin', 'POST'] as const
}

export function usePostAppidAppIdTenantIdRecipeSignin<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['signin']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['signin']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signin']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signin']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdTenantIdRecipeSigninKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['signin']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signin']['post']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signin']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signin']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signin']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>']['<tenantId>'].recipe.signin.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppidAppIdTenantIdRecipeSignupKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/signup', 'POST'] as const
}

export function usePostAppidAppIdTenantIdRecipeSignup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['signup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['signup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signup']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdTenantIdRecipeSignupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['signup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signup']['post']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signup']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>']['<tenantId>'].recipe.signup.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppidAppIdTenantIdRecipeUserKey(
  options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/user', keyArgs] as const
}

export function useGetAppidAppIdTenantIdRecipeUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdTenantIdRecipeUserKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>']['<tenantId>'].recipe.user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdTenantIdRecipeUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdTenantIdRecipeUserKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>']['<tenantId>'].recipe.user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAppidAppIdTenantIdRecipeUserKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/user', 'PUT'] as const
}

export function usePutAppidAppIdTenantIdRecipeUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['put']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['put']>[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAppidAppIdTenantIdRecipeUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['put']>[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['put']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>']['<tenantId>'].recipe.user.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppidAppIdTenantIdRecipeUserPasswordResetTokenKey() {
  return [
    'appid-<appId>',
    '/appid-<appId>/<tenantId>/recipe/user/password/reset/token',
    'POST',
  ] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['token']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['token']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['token']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdTenantIdRecipeUserPasswordResetTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['token']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['token']['post']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['token']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['token']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['token']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'][
          '<tenantId>'
        ].recipe.user.password.reset.token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppidAppIdTenantIdRecipeUserPasswordResetKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/user/password/reset', 'POST'] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdTenantIdRecipeUserPasswordResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['post']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'][
          '<tenantId>'
        ].recipe.user.password.reset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppidAppIdTenantIdRecipeUserPasswordhashImportKey() {
  return [
    'appid-<appId>',
    '/appid-<appId>/<tenantId>/recipe/user/passwordhash/import',
    'POST',
  ] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['passwordhash']['import']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['passwordhash']['import']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['passwordhash']['import']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdTenantIdRecipeUserPasswordhashImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['passwordhash']['import']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['passwordhash']['import']['post']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['passwordhash']['import']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['passwordhash']['import']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['passwordhash']['import']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'][
          '<tenantId>'
        ].recipe.user.passwordhash.import.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppidAppIdTenantIdRecipeUserPasswordResetTokenConsumeKey() {
  return [
    'appid-<appId>',
    '/appid-<appId>/<tenantId>/recipe/user/password/reset/token/consume',
    'POST',
  ] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['token']['consume']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['token']['consume']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['token']['consume']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdTenantIdRecipeUserPasswordResetTokenConsumeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['token']['consume']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['token']['consume']['post']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['token']['consume']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['token']['consume']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['password']['reset']['token']['consume']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'][
          '<tenantId>'
        ].recipe.user.password.reset.token.consume.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppidAppIdTenantIdRecipeSigninupKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/signinup', 'POST'] as const
}

export function usePostAppidAppIdTenantIdRecipeSigninup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdTenantIdRecipeSigninupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['post']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['signinup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>']['<tenantId>'].recipe.signinup.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppidAppIdTenantIdRecipeUserKey(
  options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/user⠀', keyArgs] as const
}

export function useGetAppidAppIdTenantIdRecipeUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdTenantIdRecipeUserKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>']['<tenantId>'].recipe['user⠀'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdTenantIdRecipeUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdTenantIdRecipeUserKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user⠀']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>']['<tenantId>'].recipe['user⠀'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAppidAppIdTenantIdRecipeUsersByEmailKey(
  options: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['users']['by-email']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/users/by-email', keyArgs] as const
}

export function useGetAppidAppIdTenantIdRecipeUsersByEmail<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['users']['by-email']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['users']['by-email']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['users']['by-email']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdTenantIdRecipeUsersByEmailKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['users']['by-email']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>']['<tenantId>'].recipe.users['by-email'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdTenantIdRecipeUsersByEmail<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['users']['by-email']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['users']['by-email']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['users']['by-email']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdTenantIdRecipeUsersByEmailKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['users']['by-email']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>']['<tenantId>'].recipe.users['by-email'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAppidAppIdTenantIdRecipeUserEmailVerifyTokenKey() {
  return [
    'appid-<appId>',
    '/appid-<appId>/<tenantId>/recipe/user/email/verify/token',
    'POST',
  ] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['token']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['token']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['token']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdTenantIdRecipeUserEmailVerifyTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['token']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['token']['post']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['token']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['token']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['token']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'][
          '<tenantId>'
        ].recipe.user.email.verify.token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppidAppIdTenantIdRecipeUserEmailVerifyTokenRemoveKey() {
  return [
    'appid-<appId>',
    '/appid-<appId>/<tenantId>/recipe/user/email/verify/token/remove',
    'POST',
  ] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['token']['remove']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['token']['remove']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['token']['remove']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdTenantIdRecipeUserEmailVerifyTokenRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['token']['remove']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['token']['remove']['post']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['token']['remove']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['token']['remove']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['token']['remove']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'][
          '<tenantId>'
        ].recipe.user.email.verify.token.remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppidAppIdTenantIdRecipeUserEmailVerifyKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/user/email/verify', 'POST'] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdTenantIdRecipeUserEmailVerifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['post']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['email']['verify']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'][
          '<tenantId>'
        ].recipe.user.email.verify.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppidAppIdRecipeUserEmailVerifyKey(
  options?: Parameters<
    (typeof client)['appid-<appId>']['recipe']['user']['email']['verify']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/recipe/user/email/verify', keyArgs] as const
}

export function useGetAppidAppIdRecipeUserEmailVerify<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['email']['verify']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['email']['verify']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['appid-<appId>']['recipe']['user']['email']['verify']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeUserEmailVerifyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['email']['verify']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>'].recipe.user.email.verify.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdRecipeUserEmailVerify<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['email']['verify']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['email']['verify']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['appid-<appId>']['recipe']['user']['email']['verify']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeUserEmailVerifyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['email']['verify']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>'].recipe.user.email.verify.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAppidAppIdRecipeUserEmailVerifyRemoveKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/user/email/verify/remove', 'POST'] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['user']['email']['verify']['remove']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['user']['email']['verify']['remove']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['user']['email']['verify']['remove']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdRecipeUserEmailVerifyRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['recipe']['user']['email']['verify']['remove']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['recipe']['user']['email']['verify']['remove']['post']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['recipe']['user']['email']['verify']['remove']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['user']['email']['verify']['remove']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['user']['email']['verify']['remove']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'].recipe.user.email.verify.remove.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppidAppIdRecipeUserMetadataKey(
  options: Parameters<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/recipe/user/metadata', keyArgs] as const
}

export function useGetAppidAppIdRecipeUserMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeUserMetadataKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>'].recipe.user.metadata.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdRecipeUserMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeUserMetadataKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>'].recipe.user.metadata.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAppidAppIdRecipeUserMetadataKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/user/metadata', 'PUT'] as const
}

export function usePutAppidAppIdRecipeUserMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['put']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['put']>[0]
      options?: Parameters<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAppidAppIdRecipeUserMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['put']>[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['recipe']['user']['metadata']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['user']['metadata']['put']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['user']['metadata']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'].recipe.user.metadata.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppidAppIdRecipeUserMetadataRemoveKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/user/metadata/remove', 'POST'] as const
}

export function usePostAppidAppIdRecipeUserMetadataRemove<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['remove']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['recipe']['user']['metadata']['remove']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['user']['metadata']['remove']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['user']['metadata']['remove']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdRecipeUserMetadataRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['recipe']['user']['metadata']['remove']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['recipe']['user']['metadata']['remove']['post']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['recipe']['user']['metadata']['remove']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['user']['metadata']['remove']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['user']['metadata']['remove']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'].recipe.user.metadata.remove.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAppidAppIdTenantIdRecipeUserRoleKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/user/role', 'PUT'] as const
}

export function usePutAppidAppIdTenantIdRecipeUserRole<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['role']['put']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['role']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['role']['put']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['role']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAppidAppIdTenantIdRecipeUserRoleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['role']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['role']['put']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['role']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['role']['put']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['role']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>']['<tenantId>'].recipe.user.role.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppidAppIdTenantIdRecipeUserRoleRemoveKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/user/role/remove', 'POST'] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['role']['remove']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['role']['remove']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['role']['remove']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdTenantIdRecipeUserRoleRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['role']['remove']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['role']['remove']['post']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['role']['remove']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['role']['remove']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['role']['remove']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'][
          '<tenantId>'
        ].recipe.user.role.remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppidAppIdTenantIdRecipeUserRolesKey(
  options: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['roles']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/user/roles', keyArgs] as const
}

export function useGetAppidAppIdTenantIdRecipeUserRoles<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['roles']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['roles']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['roles']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdTenantIdRecipeUserRolesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['roles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>']['<tenantId>'].recipe.user.roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdTenantIdRecipeUserRoles<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['roles']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['roles']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['roles']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdTenantIdRecipeUserRolesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['user']['roles']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>']['<tenantId>'].recipe.user.roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAppidAppIdTenantIdRecipeRoleUsersKey(
  options: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['role']['users']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/role/users', keyArgs] as const
}

export function useGetAppidAppIdTenantIdRecipeRoleUsers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['role']['users']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['role']['users']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['role']['users']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdTenantIdRecipeRoleUsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['role']['users']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>']['<tenantId>'].recipe.role.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdTenantIdRecipeRoleUsers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['role']['users']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['role']['users']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['role']['users']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdTenantIdRecipeRoleUsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['role']['users']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>']['<tenantId>'].recipe.role.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAppidAppIdRecipeRoleKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/role', 'PUT'] as const
}

export function usePutAppidAppIdRecipeRole<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['role']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['role']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['appid-<appId>']['recipe']['role']['put']>[0]
      options?: Parameters<(typeof client)['appid-<appId>']['recipe']['role']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAppidAppIdRecipeRoleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['role']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['appid-<appId>']['recipe']['role']['put']>[0]
        options?: Parameters<(typeof client)['appid-<appId>']['recipe']['role']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['appid-<appId>']['recipe']['role']['put']>[0]
            options?: Parameters<(typeof client)['appid-<appId>']['recipe']['role']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'].recipe.role.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppidAppIdRecipeRolePermissionsKey(
  options: Parameters<(typeof client)['appid-<appId>']['recipe']['role']['permissions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/recipe/role/permissions', keyArgs] as const
}

export function useGetAppidAppIdRecipeRolePermissions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['role']['permissions']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['role']['permissions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['appid-<appId>']['recipe']['role']['permissions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeRolePermissionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['appid-<appId>']['recipe']['role']['permissions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>'].recipe.role.permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdRecipeRolePermissions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['role']['permissions']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['role']['permissions']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['appid-<appId>']['recipe']['role']['permissions']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeRolePermissionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['appid-<appId>']['recipe']['role']['permissions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>'].recipe.role.permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAppidAppIdRecipeRolePermissionsRemoveKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/role/permissions/remove', 'POST'] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['role']['permissions']['remove']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['role']['permissions']['remove']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['role']['permissions']['remove']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdRecipeRolePermissionsRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['recipe']['role']['permissions']['remove']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['recipe']['role']['permissions']['remove']['post']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['recipe']['role']['permissions']['remove']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['role']['permissions']['remove']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['role']['permissions']['remove']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'].recipe.role.permissions.remove.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppidAppIdRecipePermissionRolesKey(
  options: Parameters<(typeof client)['appid-<appId>']['recipe']['permission']['roles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/recipe/permission/roles', keyArgs] as const
}

export function useGetAppidAppIdRecipePermissionRoles<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['permission']['roles']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['permission']['roles']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['appid-<appId>']['recipe']['permission']['roles']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipePermissionRolesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['appid-<appId>']['recipe']['permission']['roles']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>'].recipe.permission.roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdRecipePermissionRoles<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['permission']['roles']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['permission']['roles']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['appid-<appId>']['recipe']['permission']['roles']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipePermissionRolesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['appid-<appId>']['recipe']['permission']['roles']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>'].recipe.permission.roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAppidAppIdRecipeRoleRemoveKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/role/remove', 'POST'] as const
}

export function usePostAppidAppIdRecipeRoleRemove<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['role']['remove']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['role']['remove']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['appid-<appId>']['recipe']['role']['remove']['post']>[0]
      options?: Parameters<(typeof client)['appid-<appId>']['recipe']['role']['remove']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdRecipeRoleRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['role']['remove']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['appid-<appId>']['recipe']['role']['remove']['post']>[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['recipe']['role']['remove']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['role']['remove']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['role']['remove']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'].recipe.role.remove.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppidAppIdRecipeRolesKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/roles'] as const
}

export function useGetAppidAppIdRecipeRoles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['roles']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['roles']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['recipe']['roles']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeRolesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['appid-<appId>'].recipe.roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdRecipeRoles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['roles']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['roles']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['recipe']['roles']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeRolesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['appid-<appId>'].recipe.roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAppidAppIdTenantIdRecipeSessionKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/session', 'POST'] as const
}

export function usePostAppidAppIdTenantIdRecipeSession<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdTenantIdRecipeSessionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['post']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>']['<tenantId>'].recipe.session.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppidAppIdRecipeSessionKey(
  options?: Parameters<(typeof client)['appid-<appId>']['recipe']['session']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/recipe/session', keyArgs] as const
}

export function useGetAppidAppIdRecipeSession<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['recipe']['session']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeSessionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['appid-<appId>'].recipe.session.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdRecipeSession<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['recipe']['session']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeSessionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['appid-<appId>'].recipe.session.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAppidAppIdTenantIdRecipeSessionRemoveKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/session/remove', 'POST'] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['remove']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['remove']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['remove']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdTenantIdRecipeSessionRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['remove']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['remove']['post']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['remove']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['remove']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['remove']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'][
          '<tenantId>'
        ].recipe.session.remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppidAppIdRecipeSessionVerifyKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/session/verify', 'POST'] as const
}

export function usePostAppidAppIdRecipeSessionVerify<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['verify']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['verify']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['appid-<appId>']['recipe']['session']['verify']['post']>[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['session']['verify']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdRecipeSessionVerifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['verify']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['appid-<appId>']['recipe']['session']['verify']['post']>[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['recipe']['session']['verify']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['session']['verify']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['session']['verify']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'].recipe.session.verify.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppidAppIdRecipeSessionRefreshKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/session/refresh', 'POST'] as const
}

export function usePostAppidAppIdRecipeSessionRefresh<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['refresh']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['refresh']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['appid-<appId>']['recipe']['session']['refresh']['post']>[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['session']['refresh']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdRecipeSessionRefreshKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['refresh']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['recipe']['session']['refresh']['post']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['recipe']['session']['refresh']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['session']['refresh']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['session']['refresh']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'].recipe.session.refresh.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppidAppIdTenantIdRecipeSessionUserKey(
  options?: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['user']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/session/user', keyArgs] as const
}

export function useGetAppidAppIdTenantIdRecipeSessionUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['user']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['user']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['user']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdTenantIdRecipeSessionUserKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['user']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>']['<tenantId>'].recipe.session.user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdTenantIdRecipeSessionUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['user']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['user']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['user']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdTenantIdRecipeSessionUserKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['session']['user']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>']['<tenantId>'].recipe.session.user.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAppidAppIdRecipeSessionRegenerateKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/session/regenerate', 'POST'] as const
}

export function usePostAppidAppIdRecipeSessionRegenerate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['regenerate']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['regenerate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['session']['regenerate']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['session']['regenerate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdRecipeSessionRegenerateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['regenerate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['recipe']['session']['regenerate']['post']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['recipe']['session']['regenerate']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['session']['regenerate']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['session']['regenerate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'].recipe.session.regenerate.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppidAppIdRecipeSessionDataKey(
  options?: Parameters<(typeof client)['appid-<appId>']['recipe']['session']['data']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/recipe/session/data', keyArgs] as const
}

export function useGetAppidAppIdRecipeSessionData<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['data']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['data']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['recipe']['session']['data']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeSessionDataKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['data']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['appid-<appId>'].recipe.session.data.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdRecipeSessionData<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['data']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['data']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['recipe']['session']['data']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeSessionDataKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['data']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['appid-<appId>'].recipe.session.data.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAppidAppIdRecipeSessionDataKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/session/data', 'PUT'] as const
}

export function usePutAppidAppIdRecipeSessionData<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['data']['put']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['data']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['appid-<appId>']['recipe']['session']['data']['put']>[0]
      options?: Parameters<(typeof client)['appid-<appId>']['recipe']['session']['data']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAppidAppIdRecipeSessionDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['session']['data']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['appid-<appId>']['recipe']['session']['data']['put']>[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['recipe']['session']['data']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['session']['data']['put']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['session']['data']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'].recipe.session.data.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppidAppIdRecipeJwtKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/jwt', 'POST'] as const
}

export function usePostAppidAppIdRecipeJwt<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['jwt']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['jwt']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['appid-<appId>']['recipe']['jwt']['post']>[0]
      options?: Parameters<(typeof client)['appid-<appId>']['recipe']['jwt']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdRecipeJwtKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['jwt']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['appid-<appId>']['recipe']['jwt']['post']>[0]
        options?: Parameters<(typeof client)['appid-<appId>']['recipe']['jwt']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['appid-<appId>']['recipe']['jwt']['post']>[0]
            options?: Parameters<(typeof client)['appid-<appId>']['recipe']['jwt']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'].recipe.jwt.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppidAppIdRecipeJwtJwksKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/jwt/jwks'] as const
}

export function useGetAppidAppIdRecipeJwtJwks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['jwt']['jwks']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['jwt']['jwks']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['recipe']['jwt']['jwks']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeJwtJwksKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['jwt']['jwks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['appid-<appId>'].recipe.jwt.jwks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdRecipeJwtJwks<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['jwt']['jwks']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['jwt']['jwks']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['recipe']['jwt']['jwks']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeJwtJwksKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['jwt']['jwks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['appid-<appId>'].recipe.jwt.jwks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAppidAppIdWellKnownJwksJsonKey() {
  return ['appid-<appId>', '/appid-<appId>/.well-known/jwks.json'] as const
}

export function useGetAppidAppIdWellKnownJwksJson<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['.well-known']['jwks.json']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['.well-known']['jwks.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['.well-known']['jwks.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdWellKnownJwksJsonKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['.well-known']['jwks.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>']['.well-known']['jwks.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdWellKnownJwksJson<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['.well-known']['jwks.json']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['.well-known']['jwks.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['.well-known']['jwks.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdWellKnownJwksJsonKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['.well-known']['jwks.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>']['.well-known']['jwks.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAppidAppIdTenantIdRecipeJwtDataKey(
  options?: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['jwt']['data']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/jwt/data', keyArgs] as const
}

export function useGetAppidAppIdTenantIdRecipeJwtData<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['jwt']['data']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['jwt']['data']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['jwt']['data']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdTenantIdRecipeJwtDataKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['jwt']['data']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>']['<tenantId>'].recipe.jwt.data.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdTenantIdRecipeJwtData<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['jwt']['data']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['jwt']['data']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['jwt']['data']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdTenantIdRecipeJwtDataKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['jwt']['data']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>']['<tenantId>'].recipe.jwt.data.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAppidAppIdTenantIdRecipeJwtDataKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/jwt/data', 'PUT'] as const
}

export function usePutAppidAppIdTenantIdRecipeJwtData<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['jwt']['data']['put']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['jwt']['data']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['jwt']['data']['put']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['jwt']['data']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAppidAppIdTenantIdRecipeJwtDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['recipe']['jwt']['data']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['jwt']['data']['put']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['jwt']['data']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['jwt']['data']['put']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['jwt']['data']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>']['<tenantId>'].recipe.jwt.data.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAppidAppIdRecipeDashboardUserKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/dashboard/user', 'PUT'] as const
}

export function usePutAppidAppIdRecipeDashboardUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['user']['put']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['user']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['appid-<appId>']['recipe']['dashboard']['user']['put']>[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['dashboard']['user']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAppidAppIdRecipeDashboardUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['user']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['appid-<appId>']['recipe']['dashboard']['user']['put']>[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['recipe']['dashboard']['user']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['dashboard']['user']['put']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['dashboard']['user']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'].recipe.dashboard.user.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppidAppIdRecipeDashboardUserKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/dashboard/user', 'POST'] as const
}

export function usePostAppidAppIdRecipeDashboardUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['user']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['user']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['appid-<appId>']['recipe']['dashboard']['user']['post']>[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['dashboard']['user']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdRecipeDashboardUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['user']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['appid-<appId>']['recipe']['dashboard']['user']['post']>[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['recipe']['dashboard']['user']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['dashboard']['user']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['dashboard']['user']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'].recipe.dashboard.user.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAppidAppIdRecipeDashboardUserKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/dashboard/user', 'DELETE'] as const
}

export function useDeleteAppidAppIdRecipeDashboardUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['user']['delete']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['user']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['dashboard']['user']['delete']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['dashboard']['user']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAppidAppIdRecipeDashboardUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['user']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client)['appid-<appId>']['recipe']['dashboard']['user']['delete']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['recipe']['dashboard']['user']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['dashboard']['user']['delete']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['dashboard']['user']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'].recipe.dashboard.user.delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppidAppIdRecipeDashboardUsersKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/dashboard/users'] as const
}

export function useGetAppidAppIdRecipeDashboardUsers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['users']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['users']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['recipe']['dashboard']['users']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeDashboardUsersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['users']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>'].recipe.dashboard.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdRecipeDashboardUsers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['users']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['users']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['recipe']['dashboard']['users']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeDashboardUsersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['users']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>'].recipe.dashboard.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAppidAppIdRecipeDashboardSessionVerifyKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/dashboard/session/verify', 'POST'] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['dashboard']['session']['verify']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['dashboard']['session']['verify']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['dashboard']['session']['verify']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdRecipeDashboardSessionVerifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['recipe']['dashboard']['session']['verify']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['recipe']['dashboard']['session']['verify']['post']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['recipe']['dashboard']['session']['verify']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['dashboard']['session']['verify']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['dashboard']['session']['verify']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'].recipe.dashboard.session.verify.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAppidAppIdRecipeDashboardSessionKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/dashboard/session', 'DELETE'] as const
}

export function useDeleteAppidAppIdRecipeDashboardSession<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['session']['delete']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['session']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['dashboard']['session']['delete']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['dashboard']['session']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAppidAppIdRecipeDashboardSessionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['session']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client)['appid-<appId>']['recipe']['dashboard']['session']['delete']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['recipe']['dashboard']['session']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['dashboard']['session']['delete']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['dashboard']['session']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'].recipe.dashboard.session.delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppidAppIdRecipeDashboardSigninKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/dashboard/signin', 'POST'] as const
}

export function usePostAppidAppIdRecipeDashboardSignin<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['signin']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['signin']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['appid-<appId>']['recipe']['dashboard']['signin']['post']>[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['dashboard']['signin']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdRecipeDashboardSigninKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['signin']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['recipe']['dashboard']['signin']['post']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['recipe']['dashboard']['signin']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['dashboard']['signin']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['dashboard']['signin']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'].recipe.dashboard.signin.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppidAppIdRecipeDashboardUserSessionsKey(
  options?: Parameters<
    (typeof client)['appid-<appId>']['recipe']['dashboard']['user']['sessions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/recipe/dashboard/user/sessions', keyArgs] as const
}

export function useGetAppidAppIdRecipeDashboardUserSessions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['user']['sessions']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['dashboard']['user']['sessions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['appid-<appId>']['recipe']['dashboard']['user']['sessions']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeDashboardUserSessionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['recipe']['dashboard']['user']['sessions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>'].recipe.dashboard.user.sessions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdRecipeDashboardUserSessions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['dashboard']['user']['sessions']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['dashboard']['user']['sessions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['appid-<appId>']['recipe']['dashboard']['user']['sessions']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeDashboardUserSessionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['recipe']['dashboard']['user']['sessions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>'].recipe.dashboard.user.sessions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAppidAppIdApiversionKey(
  options?: Parameters<(typeof client)['appid-<appId>']['apiversion']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/apiversion', keyArgs] as const
}

export function useGetAppidAppIdApiversion<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['apiversion']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['apiversion']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['apiversion']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdApiversionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['apiversion']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['appid-<appId>'].apiversion.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdApiversion<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['apiversion']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['apiversion']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['apiversion']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdApiversionKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['apiversion']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['appid-<appId>'].apiversion.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetConfigKey(options?: Parameters<typeof client.config.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['config', '/config', keyArgs] as const
}

export function useGetConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.config.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConfigKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.config.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetConfigKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAppidAppIdTenantIdIndexKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/'] as const
}

export function useGetAppidAppIdTenantIdIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdTenantIdIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['appid-<appId>']['<tenantId>'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdTenantIdIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdTenantIdIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['appid-<appId>']['<tenantId>'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAppidAppIdTenantIdHelloKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/hello'] as const
}

export function useGetAppidAppIdTenantIdHello<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['hello']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdTenantIdHelloKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['appid-<appId>']['<tenantId>'].hello.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdTenantIdHello<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['hello']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdTenantIdHelloKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['appid-<appId>']['<tenantId>'].hello.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAppidAppIdTenantIdHelloKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/hello', 'PUT'] as const
}

export function usePutAppidAppIdTenantIdHello<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['hello']['put']>[0]
      options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['hello']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAppidAppIdTenantIdHelloKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['hello']['put']>[0]
        options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['hello']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['hello']['put']>[0]
            options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['hello']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>']['<tenantId>'].hello.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppidAppIdTenantIdHelloKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/hello', 'POST'] as const
}

export function usePostAppidAppIdTenantIdHello<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['hello']['post']>[0]
      options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['hello']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdTenantIdHelloKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['hello']['post']>[0]
        options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['hello']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['hello']['post']>[0]
            options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['hello']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>']['<tenantId>'].hello.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAppidAppIdTenantIdHelloKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/hello', 'DELETE'] as const
}

export function useDeleteAppidAppIdTenantIdHello<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['hello']['delete']>[0]
      options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['hello']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAppidAppIdTenantIdHelloKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['hello']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['hello']['delete']>[0]
        options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['hello']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['hello']['delete']>[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['hello']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>']['<tenantId>'].hello.delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppidAppIdTelemetryKey() {
  return ['appid-<appId>', '/appid-<appId>/telemetry'] as const
}

export function useGetAppidAppIdTelemetry<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['telemetry']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['telemetry']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['telemetry']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdTelemetryKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['telemetry']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['appid-<appId>'].telemetry.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdTelemetry<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['telemetry']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['telemetry']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['telemetry']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdTelemetryKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['telemetry']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['appid-<appId>'].telemetry.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAppidAppIdTenantIdUsersCountKey(
  options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['users']['count']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/users/count', keyArgs] as const
}

export function useGetAppidAppIdTenantIdUsersCount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['count']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['count']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['users']['count']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdTenantIdUsersCountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['count']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>']['<tenantId>'].users.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdTenantIdUsersCount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['count']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['count']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['users']['count']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdTenantIdUsersCountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['count']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>']['<tenantId>'].users.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAppidAppIdUsersCountActiveKey(
  options: Parameters<(typeof client)['appid-<appId>']['users']['count']['active']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/users/count/active', keyArgs] as const
}

export function useGetAppidAppIdUsersCountActive<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['users']['count']['active']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['users']['count']['active']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['appid-<appId>']['users']['count']['active']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdUsersCountActiveKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['users']['count']['active']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['appid-<appId>'].users.count.active.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdUsersCountActive<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['users']['count']['active']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['users']['count']['active']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['appid-<appId>']['users']['count']['active']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdUsersCountActiveKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['users']['count']['active']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['appid-<appId>'].users.count.active.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAppidAppIdTenantIdUsersKey(
  options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/users', keyArgs] as const
}

export function useGetAppidAppIdTenantIdUsers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['users']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdTenantIdUsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['appid-<appId>']['<tenantId>'].users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdTenantIdUsers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['<tenantId>']['users']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdTenantIdUsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['appid-<appId>']['<tenantId>'].users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAppidAppIdUserRemoveKey() {
  return ['appid-<appId>', '/appid-<appId>/user/remove', 'POST'] as const
}

export function usePostAppidAppIdUserRemove<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['remove']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['remove']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['appid-<appId>']['user']['remove']['post']>[0]
      options?: Parameters<(typeof client)['appid-<appId>']['user']['remove']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdUserRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['remove']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['appid-<appId>']['user']['remove']['post']>[0]
        options?: Parameters<(typeof client)['appid-<appId>']['user']['remove']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['appid-<appId>']['user']['remove']['post']>[0]
            options?: Parameters<(typeof client)['appid-<appId>']['user']['remove']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'].user.remove.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppidAppIdUserSearchTagsKey() {
  return ['appid-<appId>', '/appid-<appId>/user/search/tags'] as const
}

export function useGetAppidAppIdUserSearchTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['search']['tags']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['search']['tags']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['user']['search']['tags']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdUserSearchTagsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['search']['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['appid-<appId>'].user.search.tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdUserSearchTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['search']['tags']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['search']['tags']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['user']['search']['tags']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdUserSearchTagsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['search']['tags']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['appid-<appId>'].user.search.tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAppidAppIdEeFeatureflagKey() {
  return ['appid-<appId>', '/appid-<appId>/ee/featureflag'] as const
}

export function useGetAppidAppIdEeFeatureflag<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['featureflag']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['featureflag']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['ee']['featureflag']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdEeFeatureflagKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['featureflag']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['appid-<appId>'].ee.featureflag.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdEeFeatureflag<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['featureflag']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['featureflag']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['ee']['featureflag']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdEeFeatureflagKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['featureflag']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['appid-<appId>'].ee.featureflag.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAppidAppIdEeLicenseKey() {
  return ['appid-<appId>', '/appid-<appId>/ee/license'] as const
}

export function useGetAppidAppIdEeLicense<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['license']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['license']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['ee']['license']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdEeLicenseKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['license']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['appid-<appId>'].ee.license.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdEeLicense<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['license']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['license']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['ee']['license']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdEeLicenseKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['license']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['appid-<appId>'].ee.license.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAppidAppIdEeLicenseKey() {
  return ['appid-<appId>', '/appid-<appId>/ee/license', 'PUT'] as const
}

export function usePutAppidAppIdEeLicense<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['license']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['license']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['appid-<appId>']['ee']['license']['put']>[0]
      options?: Parameters<(typeof client)['appid-<appId>']['ee']['license']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAppidAppIdEeLicenseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['license']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['appid-<appId>']['ee']['license']['put']>[0]
        options?: Parameters<(typeof client)['appid-<appId>']['ee']['license']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['appid-<appId>']['ee']['license']['put']>[0]
            options?: Parameters<(typeof client)['appid-<appId>']['ee']['license']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'].ee.license.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAppidAppIdEeLicenseKey() {
  return ['appid-<appId>', '/appid-<appId>/ee/license', 'DELETE'] as const
}

export function useDeleteAppidAppIdEeLicense<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['license']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['license']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['appid-<appId>']['ee']['license']['delete']>[0]
      options?: Parameters<(typeof client)['appid-<appId>']['ee']['license']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAppidAppIdEeLicenseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['ee']['license']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['appid-<appId>']['ee']['license']['delete']>[0]
        options?: Parameters<(typeof client)['appid-<appId>']['ee']['license']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['appid-<appId>']['ee']['license']['delete']>[0]
            options?: Parameters<(typeof client)['appid-<appId>']['ee']['license']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'].ee.license.delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppidAppIdUserIdKey(
  options?: Parameters<(typeof client)['appid-<appId>']['user']['id']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/user/id', keyArgs] as const
}

export function useGetAppidAppIdUserId<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['id']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['id']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['user']['id']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdUserIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['id']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['appid-<appId>'].user.id.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdUserId<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['id']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['id']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['user']['id']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdUserIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['user']['id']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['appid-<appId>'].user.id.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAppidAppIdTenantIdUsersByAccountinfoKey(
  options: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['users']['by-accountinfo']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/users/by-accountinfo', keyArgs] as const
}

export function useGetAppidAppIdTenantIdUsersByAccountinfo<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['by-accountinfo']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['by-accountinfo']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['users']['by-accountinfo']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdTenantIdUsersByAccountinfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['<tenantId>']['users']['by-accountinfo']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>']['<tenantId>'].users['by-accountinfo'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdTenantIdUsersByAccountinfo<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['by-accountinfo']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['<tenantId>']['users']['by-accountinfo']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['users']['by-accountinfo']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdTenantIdUsersByAccountinfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['<tenantId>']['users']['by-accountinfo']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>']['<tenantId>'].users['by-accountinfo'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAppidAppIdRequestsStatsKey() {
  return ['appid-<appId>', '/appid-<appId>/requests/stats'] as const
}

export function useGetAppidAppIdRequestsStats<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['requests']['stats']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['requests']['stats']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['requests']['stats']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRequestsStatsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['requests']['stats']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['appid-<appId>'].requests.stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdRequestsStats<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['appid-<appId>']['requests']['stats']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['requests']['stats']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['requests']['stats']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRequestsStatsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['requests']['stats']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['appid-<appId>'].requests.stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRecipeMultitenancyConnectionuridomainKey() {
  return ['recipe', '/recipe/multitenancy/connectionuridomain', 'PUT'] as const
}

export function usePutRecipeMultitenancyConnectionuridomain<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.recipe.multitenancy.connectionuridomain.put>[0]
      options?: Parameters<typeof client.recipe.multitenancy.connectionuridomain.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRecipeMultitenancyConnectionuridomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.recipe.multitenancy.connectionuridomain.put>[0]
        options?: Parameters<typeof client.recipe.multitenancy.connectionuridomain.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.recipe.multitenancy.connectionuridomain.put>[0]
            options?: Parameters<typeof client.recipe.multitenancy.connectionuridomain.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.recipe.multitenancy.connectionuridomain.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutRecipeMultitenancyConnectionuridomainV2Key() {
  return ['recipe', '/recipe/multitenancy/connectionuridomain/v2', 'PUT'] as const
}

export function usePutRecipeMultitenancyConnectionuridomainV2<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.v2.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.v2.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.recipe.multitenancy.connectionuridomain.v2.put>[0]
      options?: Parameters<typeof client.recipe.multitenancy.connectionuridomain.v2.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRecipeMultitenancyConnectionuridomainV2Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.v2.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.recipe.multitenancy.connectionuridomain.v2.put>[0]
        options?: Parameters<typeof client.recipe.multitenancy.connectionuridomain.v2.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.recipe.multitenancy.connectionuridomain.v2.put>[0]
            options?: Parameters<typeof client.recipe.multitenancy.connectionuridomain.v2.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.recipe.multitenancy.connectionuridomain.v2.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRecipeMultitenancyConnectionuridomainRemoveKey() {
  return ['recipe', '/recipe/multitenancy/connectionuridomain/remove', 'POST'] as const
}

export function usePostRecipeMultitenancyConnectionuridomainRemove<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.remove.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.remove.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.recipe.multitenancy.connectionuridomain.remove.post>[0]
      options?: Parameters<typeof client.recipe.multitenancy.connectionuridomain.remove.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRecipeMultitenancyConnectionuridomainRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.remove.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.recipe.multitenancy.connectionuridomain.remove.post>[0]
        options?: Parameters<typeof client.recipe.multitenancy.connectionuridomain.remove.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.recipe.multitenancy.connectionuridomain.remove.post>[0]
            options?: Parameters<
              typeof client.recipe.multitenancy.connectionuridomain.remove.post
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.recipe.multitenancy.connectionuridomain.remove.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRecipeMultitenancyConnectionuridomainListKey() {
  return ['recipe', '/recipe/multitenancy/connectionuridomain/list'] as const
}

export function useGetRecipeMultitenancyConnectionuridomainList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.list.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.recipe.multitenancy.connectionuridomain.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeMultitenancyConnectionuridomainListKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.recipe.multitenancy.connectionuridomain.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRecipeMultitenancyConnectionuridomainList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.list.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.recipe.multitenancy.connectionuridomain.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeMultitenancyConnectionuridomainListKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.recipe.multitenancy.connectionuridomain.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRecipeMultitenancyConnectionuridomainListV2Key() {
  return ['recipe', '/recipe/multitenancy/connectionuridomain/list/v2'] as const
}

export function useGetRecipeMultitenancyConnectionuridomainListV2<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.list.v2.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.list.v2.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.recipe.multitenancy.connectionuridomain.list.v2.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeMultitenancyConnectionuridomainListV2Key()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.list.v2.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.recipe.multitenancy.connectionuridomain.list.v2.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRecipeMultitenancyConnectionuridomainListV2<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.list.v2.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.list.v2.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.recipe.multitenancy.connectionuridomain.list.v2.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeMultitenancyConnectionuridomainListV2Key()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.recipe.multitenancy.connectionuridomain.list.v2.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.recipe.multitenancy.connectionuridomain.list.v2.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutRecipeMultitenancyAppKey() {
  return ['recipe', '/recipe/multitenancy/app', 'PUT'] as const
}

export function usePutRecipeMultitenancyApp<
  TError = Exclude<Awaited<ReturnType<typeof client.recipe.multitenancy.app.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.recipe.multitenancy.app.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.recipe.multitenancy.app.put>[0]
      options?: Parameters<typeof client.recipe.multitenancy.app.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRecipeMultitenancyAppKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.recipe.multitenancy.app.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.recipe.multitenancy.app.put>[0]
        options?: Parameters<typeof client.recipe.multitenancy.app.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.recipe.multitenancy.app.put>[0]
            options?: Parameters<typeof client.recipe.multitenancy.app.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.recipe.multitenancy.app.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutRecipeMultitenancyAppV2Key() {
  return ['recipe', '/recipe/multitenancy/app/v2', 'PUT'] as const
}

export function usePutRecipeMultitenancyAppV2<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.app.v2.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.recipe.multitenancy.app.v2.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.recipe.multitenancy.app.v2.put>[0]
      options?: Parameters<typeof client.recipe.multitenancy.app.v2.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRecipeMultitenancyAppV2Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.recipe.multitenancy.app.v2.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.recipe.multitenancy.app.v2.put>[0]
        options?: Parameters<typeof client.recipe.multitenancy.app.v2.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.recipe.multitenancy.app.v2.put>[0]
            options?: Parameters<typeof client.recipe.multitenancy.app.v2.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.recipe.multitenancy.app.v2.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRecipeMultitenancyAppRemoveKey() {
  return ['recipe', '/recipe/multitenancy/app/remove', 'POST'] as const
}

export function usePostRecipeMultitenancyAppRemove<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.app.remove.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.recipe.multitenancy.app.remove.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.recipe.multitenancy.app.remove.post>[0]
      options?: Parameters<typeof client.recipe.multitenancy.app.remove.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRecipeMultitenancyAppRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.recipe.multitenancy.app.remove.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.recipe.multitenancy.app.remove.post>[0]
        options?: Parameters<typeof client.recipe.multitenancy.app.remove.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.recipe.multitenancy.app.remove.post>[0]
            options?: Parameters<typeof client.recipe.multitenancy.app.remove.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.recipe.multitenancy.app.remove.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRecipeMultitenancyAppListKey() {
  return ['recipe', '/recipe/multitenancy/app/list'] as const
}

export function useGetRecipeMultitenancyAppList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.app.list.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.recipe.multitenancy.app.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.recipe.multitenancy.app.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeMultitenancyAppListKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.recipe.multitenancy.app.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe.multitenancy.app.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRecipeMultitenancyAppList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.app.list.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.recipe.multitenancy.app.list.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.recipe.multitenancy.app.list.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeMultitenancyAppListKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.recipe.multitenancy.app.list.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe.multitenancy.app.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetRecipeMultitenancyAppListV2Key() {
  return ['recipe', '/recipe/multitenancy/app/list/v2'] as const
}

export function useGetRecipeMultitenancyAppListV2<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.app.list.v2.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.recipe.multitenancy.app.list.v2.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.recipe.multitenancy.app.list.v2.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeMultitenancyAppListV2Key()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.recipe.multitenancy.app.list.v2.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe.multitenancy.app.list.v2.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRecipeMultitenancyAppListV2<
  TError = Exclude<
    Awaited<ReturnType<typeof client.recipe.multitenancy.app.list.v2.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.recipe.multitenancy.app.list.v2.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.recipe.multitenancy.app.list.v2.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRecipeMultitenancyAppListV2Key()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.recipe.multitenancy.app.list.v2.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.recipe.multitenancy.app.list.v2.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAppidAppIdRecipeMultitenancyTenantKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/multitenancy/tenant', 'PUT'] as const
}

export function usePutAppidAppIdRecipeMultitenancyTenant<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['put']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['put']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAppidAppIdRecipeMultitenancyTenantKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['put']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['put']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'].recipe.multitenancy.tenant.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAppidAppIdRecipeMultitenancyTenantV2Key() {
  return ['appid-<appId>', '/appid-<appId>/recipe/multitenancy/tenant/v2', 'PUT'] as const
}

export function usePutAppidAppIdRecipeMultitenancyTenantV2<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['v2']['put']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['v2']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['v2']['put']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['v2']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAppidAppIdRecipeMultitenancyTenantV2Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['v2']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['v2']['put']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['v2']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['v2']['put']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['v2']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'].recipe.multitenancy.tenant.v2.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppidAppIdTenantIdRecipeMultitenancyTenantKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant'] as const
}

export function useGetAppidAppIdTenantIdRecipeMultitenancyTenant<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdTenantIdRecipeMultitenancyTenantKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>']['<tenantId>'].recipe.multitenancy.tenant.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdTenantIdRecipeMultitenancyTenant<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdTenantIdRecipeMultitenancyTenantKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>']['<tenantId>'].recipe.multitenancy.tenant.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAppidAppIdTenantIdRecipeMultitenancyTenantV2Key() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant/v2'] as const
}

export function useGetAppidAppIdTenantIdRecipeMultitenancyTenantV2<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['v2']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['v2']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['v2']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdTenantIdRecipeMultitenancyTenantV2Key()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['v2']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>']['<tenantId>'].recipe.multitenancy.tenant.v2.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdTenantIdRecipeMultitenancyTenantV2<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['v2']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['v2']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['v2']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdTenantIdRecipeMultitenancyTenantV2Key()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['v2']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>']['<tenantId>'].recipe.multitenancy.tenant.v2.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAppidAppIdTenantIdRecipeDashboardTenantCoreConfigKey() {
  return ['appid-<appId>', '/appid-<appId>/<tenantId>/recipe/dashboard/tenant/core-config'] as const
}

export function useGetAppidAppIdTenantIdRecipeDashboardTenantCoreConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['dashboard']['tenant']['core-config']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['dashboard']['tenant']['core-config']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['dashboard']['tenant']['core-config']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdTenantIdRecipeDashboardTenantCoreConfigKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['dashboard']['tenant']['core-config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>']['<tenantId>'].recipe.dashboard.tenant['core-config'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdTenantIdRecipeDashboardTenantCoreConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['dashboard']['tenant']['core-config']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['dashboard']['tenant']['core-config']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['appid-<appId>']['<tenantId>']['recipe']['dashboard']['tenant']['core-config']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdTenantIdRecipeDashboardTenantCoreConfigKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['dashboard']['tenant']['core-config']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>']['<tenantId>'].recipe.dashboard.tenant['core-config'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAppidAppIdRecipeMultitenancyTenantRemoveKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/multitenancy/tenant/remove', 'POST'] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['remove']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['remove']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['remove']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdRecipeMultitenancyTenantRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['remove']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['remove']['post']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['remove']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['remove']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['remove']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          'appid-<appId>'
        ].recipe.multitenancy.tenant.remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppidAppIdRecipeMultitenancyTenantListKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/multitenancy/tenant/list'] as const
}

export function useGetAppidAppIdRecipeMultitenancyTenantList<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeMultitenancyTenantListKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>'].recipe.multitenancy.tenant.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdRecipeMultitenancyTenantList<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeMultitenancyTenantListKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>'].recipe.multitenancy.tenant.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAppidAppIdRecipeMultitenancyTenantListV2Key() {
  return ['appid-<appId>', '/appid-<appId>/recipe/multitenancy/tenant/list/v2'] as const
}

export function useGetAppidAppIdRecipeMultitenancyTenantListV2<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['v2']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['v2']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['v2']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeMultitenancyTenantListV2Key()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['v2']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>'].recipe.multitenancy.tenant.list.v2.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdRecipeMultitenancyTenantListV2<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['v2']['get']
      >
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['v2']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['v2']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeMultitenancyTenantListV2Key()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['recipe']['multitenancy']['tenant']['list']['v2']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>'].recipe.multitenancy.tenant.list.v2.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAppidAppIdTenantIdRecipeMultitenancyConfigThirdpartyKey() {
  return [
    'appid-<appId>',
    '/appid-<appId>/<tenantId>/recipe/multitenancy/config/thirdparty',
    'PUT',
  ] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['config']['thirdparty']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['config']['thirdparty']['put']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['config']['thirdparty']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAppidAppIdTenantIdRecipeMultitenancyConfigThirdpartyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['config']['thirdparty']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['config']['thirdparty']['put']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['config']['thirdparty']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['config']['thirdparty']['put']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['config']['thirdparty']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'][
          '<tenantId>'
        ].recipe.multitenancy.config.thirdparty.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppidAppIdTenantIdRecipeMultitenancyConfigThirdpartyRemoveKey() {
  return [
    'appid-<appId>',
    '/appid-<appId>/<tenantId>/recipe/multitenancy/config/thirdparty/remove',
    'POST',
  ] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['config']['thirdparty']['remove']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['config']['thirdparty']['remove']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['config']['thirdparty']['remove']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdTenantIdRecipeMultitenancyConfigThirdpartyRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['config']['thirdparty']['remove']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['config']['thirdparty']['remove']['post']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['config']['thirdparty']['remove']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['config']['thirdparty']['remove']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['config']['thirdparty']['remove']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'][
          '<tenantId>'
        ].recipe.multitenancy.config.thirdparty.remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppidAppIdTenantIdRecipeMultitenancyTenantUserKey() {
  return [
    'appid-<appId>',
    '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant/user',
    'POST',
  ] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['user']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['user']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['user']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdTenantIdRecipeMultitenancyTenantUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['user']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['user']['post']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['user']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['user']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['user']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'][
          '<tenantId>'
        ].recipe.multitenancy.tenant.user.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppidAppIdTenantIdRecipeMultitenancyTenantUserRemoveKey() {
  return [
    'appid-<appId>',
    '/appid-<appId>/<tenantId>/recipe/multitenancy/tenant/user/remove',
    'POST',
  ] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['user']['remove']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['user']['remove']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['user']['remove']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdTenantIdRecipeMultitenancyTenantUserRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['user']['remove']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['user']['remove']['post']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['user']['remove']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['user']['remove']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['<tenantId>']['recipe']['multitenancy']['tenant']['user']['remove']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'][
          '<tenantId>'
        ].recipe.multitenancy.tenant.user.remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppidAppIdRecipeOauthClientsKey(
  options: Parameters<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/recipe/oauth/clients', keyArgs] as const
}

export function useGetAppidAppIdRecipeOauthClients<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeOauthClientsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>'].recipe.oauth.clients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdRecipeOauthClients<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeOauthClientsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>'].recipe.oauth.clients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAppidAppIdRecipeOauthClientsKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/oauth/clients', 'PUT'] as const
}

export function usePutAppidAppIdRecipeOauthClients<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['put']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['put']>[0]
      options?: Parameters<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAppidAppIdRecipeOauthClientsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['put']>[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['recipe']['oauth']['clients']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['oauth']['clients']['put']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['oauth']['clients']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'].recipe.oauth.clients.put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppidAppIdRecipeOauthClientsKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/oauth/clients', 'POST'] as const
}

export function usePostAppidAppIdRecipeOauthClients<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['post']>[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['clients']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdRecipeOauthClientsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['post']>[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['recipe']['oauth']['clients']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['oauth']['clients']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['oauth']['clients']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'].recipe.oauth.clients.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppidAppIdRecipeOauthClientsListKey(
  options?: Parameters<
    (typeof client)['appid-<appId>']['recipe']['oauth']['clients']['list']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/recipe/oauth/clients/list', keyArgs] as const
}

export function useGetAppidAppIdRecipeOauthClientsList<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['list']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['list']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['appid-<appId>']['recipe']['oauth']['clients']['list']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeOauthClientsListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['list']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>'].recipe.oauth.clients.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdRecipeOauthClientsList<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['list']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['list']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['appid-<appId>']['recipe']['oauth']['clients']['list']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeOauthClientsListKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['list']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>'].recipe.oauth.clients.list.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAppidAppIdRecipeOauthClientsRemoveKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/oauth/clients/remove', 'POST'] as const
}

export function usePostAppidAppIdRecipeOauthClientsRemove<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['remove']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['clients']['remove']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['clients']['remove']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['clients']['remove']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdRecipeOauthClientsRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['recipe']['oauth']['clients']['remove']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['recipe']['oauth']['clients']['remove']['post']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['recipe']['oauth']['clients']['remove']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['oauth']['clients']['remove']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['oauth']['clients']['remove']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'].recipe.oauth.clients.remove.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppidAppIdRecipeOauthAuthRequestsConsentKey(
  options: Parameters<
    (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/recipe/oauth/auth/requests/consent', keyArgs] as const
}

export function useGetAppidAppIdRecipeOauthAuthRequestsConsent<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeOauthAuthRequestsConsentKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>'].recipe.oauth.auth.requests.consent.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdRecipeOauthAuthRequestsConsent<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeOauthAuthRequestsConsentKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>'].recipe.oauth.auth.requests.consent.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAppidAppIdRecipeOauthAuthRequestsConsentAcceptKey() {
  return [
    'appid-<appId>',
    '/appid-<appId>/recipe/oauth/auth/requests/consent/accept',
    'PUT',
  ] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['accept']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['accept']['put']
      >[0]
      options: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['accept']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAppidAppIdRecipeOauthAuthRequestsConsentAcceptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['accept']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['accept']['put']
        >[0]
        options: Parameters<
          (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['accept']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['accept']['put']
            >[0]
            options: Parameters<
              (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['accept']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          'appid-<appId>'
        ].recipe.oauth.auth.requests.consent.accept.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAppidAppIdRecipeOauthAuthRequestsConsentRejectKey() {
  return [
    'appid-<appId>',
    '/appid-<appId>/recipe/oauth/auth/requests/consent/reject',
    'PUT',
  ] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['reject']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['reject']['put']
      >[0]
      options: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['reject']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAppidAppIdRecipeOauthAuthRequestsConsentRejectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['reject']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['reject']['put']
        >[0]
        options: Parameters<
          (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['reject']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['reject']['put']
            >[0]
            options: Parameters<
              (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['consent']['reject']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          'appid-<appId>'
        ].recipe.oauth.auth.requests.consent.reject.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppidAppIdRecipeOauthAuthRequestsLoginKey(
  options: Parameters<
    (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/recipe/oauth/auth/requests/login', keyArgs] as const
}

export function useGetAppidAppIdRecipeOauthAuthRequestsLogin<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeOauthAuthRequestsLoginKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>'].recipe.oauth.auth.requests.login.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdRecipeOauthAuthRequestsLogin<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeOauthAuthRequestsLoginKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>'].recipe.oauth.auth.requests.login.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAppidAppIdRecipeOauthAuthRequestsLoginAcceptKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/oauth/auth/requests/login/accept', 'PUT'] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['accept']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['accept']['put']
      >[0]
      options: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['accept']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAppidAppIdRecipeOauthAuthRequestsLoginAcceptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['accept']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['accept']['put']
        >[0]
        options: Parameters<
          (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['accept']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['accept']['put']
            >[0]
            options: Parameters<
              (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['accept']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          'appid-<appId>'
        ].recipe.oauth.auth.requests.login.accept.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAppidAppIdRecipeOauthAuthRequestsLoginRejectKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/oauth/auth/requests/login/reject', 'PUT'] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['reject']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['reject']['put']
      >[0]
      options: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['reject']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAppidAppIdRecipeOauthAuthRequestsLoginRejectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['reject']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['reject']['put']
        >[0]
        options: Parameters<
          (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['reject']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['reject']['put']
            >[0]
            options: Parameters<
              (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['login']['reject']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          'appid-<appId>'
        ].recipe.oauth.auth.requests.login.reject.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAppidAppIdRecipeOauthAuthRequestsLogoutAcceptKey() {
  return [
    'appid-<appId>',
    '/appid-<appId>/recipe/oauth/auth/requests/logout/accept',
    'PUT',
  ] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['logout']['accept']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['logout']['accept']['put']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['logout']['accept']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAppidAppIdRecipeOauthAuthRequestsLogoutAcceptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['logout']['accept']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['logout']['accept']['put']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['logout']['accept']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['logout']['accept']['put']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['logout']['accept']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          'appid-<appId>'
        ].recipe.oauth.auth.requests.logout.accept.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAppidAppIdRecipeOauthAuthRequestsLogoutRejectKey() {
  return [
    'appid-<appId>',
    '/appid-<appId>/recipe/oauth/auth/requests/logout/reject',
    'PUT',
  ] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['logout']['reject']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['logout']['reject']['put']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['logout']['reject']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAppidAppIdRecipeOauthAuthRequestsLogoutRejectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['logout']['reject']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['logout']['reject']['put']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['logout']['reject']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['logout']['reject']['put']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['oauth']['auth']['requests']['logout']['reject']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          'appid-<appId>'
        ].recipe.oauth.auth.requests.logout.reject.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppidAppIdRecipeOauthSessionRevokeKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/oauth/session/revoke', 'POST'] as const
}

export function usePostAppidAppIdRecipeOauthSessionRevoke<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['session']['revoke']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['session']['revoke']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['session']['revoke']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['session']['revoke']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdRecipeOauthSessionRevokeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['recipe']['oauth']['session']['revoke']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['recipe']['oauth']['session']['revoke']['post']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['recipe']['oauth']['session']['revoke']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['oauth']['session']['revoke']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['oauth']['session']['revoke']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'].recipe.oauth.session.revoke.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppidAppIdRecipeOauthTokenRevokeKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/oauth/token/revoke', 'POST'] as const
}

export function usePostAppidAppIdRecipeOauthTokenRevoke<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['token']['revoke']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['token']['revoke']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['token']['revoke']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['token']['revoke']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdRecipeOauthTokenRevokeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['token']['revoke']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['recipe']['oauth']['token']['revoke']['post']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['recipe']['oauth']['token']['revoke']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['oauth']['token']['revoke']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['oauth']['token']['revoke']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'].recipe.oauth.token.revoke.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppidAppIdRecipeOauthTokensRevokeKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/oauth/tokens/revoke', 'POST'] as const
}

export function usePostAppidAppIdRecipeOauthTokensRevoke<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['tokens']['revoke']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['tokens']['revoke']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['tokens']['revoke']['post']
      >[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['tokens']['revoke']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdRecipeOauthTokensRevokeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['recipe']['oauth']['tokens']['revoke']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['recipe']['oauth']['tokens']['revoke']['post']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['recipe']['oauth']['tokens']['revoke']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['oauth']['tokens']['revoke']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['oauth']['tokens']['revoke']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'].recipe.oauth.tokens.revoke.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppidAppIdRecipeOauthAuthKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/oauth/auth'] as const
}

export function useGetAppidAppIdRecipeOauthAuth<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['auth']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['auth']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['recipe']['oauth']['auth']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeOauthAuthKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['auth']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['appid-<appId>'].recipe.oauth.auth.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdRecipeOauthAuth<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['auth']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['auth']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['appid-<appId>']['recipe']['oauth']['auth']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeOauthAuthKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['auth']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['appid-<appId>'].recipe.oauth.auth.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAppidAppIdRecipeOauthTokenKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/oauth/token', 'POST'] as const
}

export function usePostAppidAppIdRecipeOauthToken<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['token']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['token']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['appid-<appId>']['recipe']['oauth']['token']['post']>[0]
      options?: Parameters<(typeof client)['appid-<appId>']['recipe']['oauth']['token']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdRecipeOauthTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['token']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['appid-<appId>']['recipe']['oauth']['token']['post']>[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['recipe']['oauth']['token']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['oauth']['token']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['oauth']['token']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'].recipe.oauth.token.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppidAppIdRecipeOauthSessionsLogoutKey(
  options?: Parameters<
    (typeof client)['appid-<appId>']['recipe']['oauth']['sessions']['logout']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appid-<appId>', '/appid-<appId>/recipe/oauth/sessions/logout', keyArgs] as const
}

export function useGetAppidAppIdRecipeOauthSessionsLogout<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['sessions']['logout']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['sessions']['logout']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['appid-<appId>']['recipe']['oauth']['sessions']['logout']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeOauthSessionsLogoutKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['recipe']['oauth']['sessions']['logout']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>'].recipe.oauth.sessions.logout.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppidAppIdRecipeOauthSessionsLogout<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['sessions']['logout']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['sessions']['logout']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['appid-<appId>']['recipe']['oauth']['sessions']['logout']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppidAppIdRecipeOauthSessionsLogoutKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['appid-<appId>']['recipe']['oauth']['sessions']['logout']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['appid-<appId>'].recipe.oauth.sessions.logout.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAppidAppIdRecipeOauthIntrospectKey() {
  return ['appid-<appId>', '/appid-<appId>/recipe/oauth/introspect', 'POST'] as const
}

export function usePostAppidAppIdRecipeOauthIntrospect<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['introspect']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['introspect']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['appid-<appId>']['recipe']['oauth']['introspect']['post']>[0]
      options?: Parameters<
        (typeof client)['appid-<appId>']['recipe']['oauth']['introspect']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppidAppIdRecipeOauthIntrospectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['appid-<appId>']['recipe']['oauth']['introspect']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['appid-<appId>']['recipe']['oauth']['introspect']['post']
        >[0]
        options?: Parameters<
          (typeof client)['appid-<appId>']['recipe']['oauth']['introspect']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['appid-<appId>']['recipe']['oauth']['introspect']['post']
            >[0]
            options?: Parameters<
              (typeof client)['appid-<appId>']['recipe']['oauth']['introspect']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['appid-<appId>'].recipe.oauth.introspect.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
