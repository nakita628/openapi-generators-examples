import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAllowlistsKey() {
  return ['allowlists'] as const
}

export function getExportsKey() {
  return ['exports'] as const
}

export function getInboundKey() {
  return ['inbound'] as const
}

export function getIpsKey() {
  return ['ips'] as const
}

export function getMctemplatesKey() {
  return ['mctemplates'] as const
}

export function getMessagesKey() {
  return ['messages'] as const
}

export function getMetadataKey() {
  return ['metadata'] as const
}

export function getRejectsKey() {
  return ['rejects'] as const
}

export function getSendersKey() {
  return ['senders'] as const
}

export function getSubaccountsKey() {
  return ['subaccounts'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getTemplatesKey() {
  return ['templates'] as const
}

export function getUrlsKey() {
  return ['urls'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getWebhooksKey() {
  return ['webhooks'] as const
}

export function getPostAllowlistsAddKey() {
  return ['allowlists', '/allowlists/add', 'POST'] as const
}

export function usePostAllowlistsAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.allowlists.add.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.allowlists.add.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.allowlists.add.post>[0]
      options?: Parameters<typeof client.allowlists.add.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAllowlistsAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.allowlists.add.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.allowlists.add.post>[0]
        options?: Parameters<typeof client.allowlists.add.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.allowlists.add.post>[0]
            options?: Parameters<typeof client.allowlists.add.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.allowlists.add.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAllowlistsListKey() {
  return ['allowlists', '/allowlists/list', 'POST'] as const
}

export function usePostAllowlistsList<
  TError = Exclude<Awaited<ReturnType<typeof client.allowlists.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.allowlists.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.allowlists.list.post>[0]
      options?: Parameters<typeof client.allowlists.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAllowlistsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.allowlists.list.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.allowlists.list.post>[0]
        options?: Parameters<typeof client.allowlists.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.allowlists.list.post>[0]
            options?: Parameters<typeof client.allowlists.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.allowlists.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAllowlistsDeleteKey() {
  return ['allowlists', '/allowlists/delete', 'POST'] as const
}

export function usePostAllowlistsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.allowlists.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.allowlists.delete.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.allowlists.delete.post>[0]
      options?: Parameters<typeof client.allowlists.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAllowlistsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.allowlists.delete.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.allowlists.delete.post>[0]
        options?: Parameters<typeof client.allowlists.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.allowlists.delete.post>[0]
            options?: Parameters<typeof client.allowlists.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.allowlists.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostExportsInfoKey() {
  return ['exports', '/exports/info', 'POST'] as const
}

export function usePostExportsInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.info.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.exports.info.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.exports.info.post>[0]
      options?: Parameters<typeof client.exports.info.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostExportsInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.exports.info.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.exports.info.post>[0]
        options?: Parameters<typeof client.exports.info.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.exports.info.post>[0]
            options?: Parameters<typeof client.exports.info.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.exports.info.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostExportsListKey() {
  return ['exports', '/exports/list', 'POST'] as const
}

export function usePostExportsList<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.exports.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.exports.list.post>[0]
      options?: Parameters<typeof client.exports.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostExportsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.exports.list.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.exports.list.post>[0]
        options?: Parameters<typeof client.exports.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.exports.list.post>[0]
            options?: Parameters<typeof client.exports.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.exports.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostExportsRejectsKey() {
  return ['exports', '/exports/rejects', 'POST'] as const
}

export function usePostExportsRejects<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.rejects.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.exports.rejects.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.exports.rejects.post>[0]
      options?: Parameters<typeof client.exports.rejects.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostExportsRejectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.exports.rejects.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.exports.rejects.post>[0]
        options?: Parameters<typeof client.exports.rejects.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.exports.rejects.post>[0]
            options?: Parameters<typeof client.exports.rejects.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.exports.rejects.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostExportsWhitelistKey() {
  return ['exports', '/exports/whitelist', 'POST'] as const
}

export function usePostExportsWhitelist<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.whitelist.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.exports.whitelist.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.exports.whitelist.post>[0]
      options?: Parameters<typeof client.exports.whitelist.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostExportsWhitelistKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.exports.whitelist.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.exports.whitelist.post>[0]
        options?: Parameters<typeof client.exports.whitelist.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.exports.whitelist.post>[0]
            options?: Parameters<typeof client.exports.whitelist.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.exports.whitelist.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostExportsAllowlistKey() {
  return ['exports', '/exports/allowlist', 'POST'] as const
}

export function usePostExportsAllowlist<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.allowlist.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.exports.allowlist.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.exports.allowlist.post>[0]
      options?: Parameters<typeof client.exports.allowlist.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostExportsAllowlistKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.exports.allowlist.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.exports.allowlist.post>[0]
        options?: Parameters<typeof client.exports.allowlist.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.exports.allowlist.post>[0]
            options?: Parameters<typeof client.exports.allowlist.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.exports.allowlist.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostExportsActivityKey() {
  return ['exports', '/exports/activity', 'POST'] as const
}

export function usePostExportsActivity<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.activity.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.exports.activity.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.exports.activity.post>[0]
      options?: Parameters<typeof client.exports.activity.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostExportsActivityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.exports.activity.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.exports.activity.post>[0]
        options?: Parameters<typeof client.exports.activity.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.exports.activity.post>[0]
            options?: Parameters<typeof client.exports.activity.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.exports.activity.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIpsListKey() {
  return ['ips', '/ips/list', 'POST'] as const
}

export function usePostIpsList<
  TError = Exclude<Awaited<ReturnType<typeof client.ips.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ips.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ips.list.post>[0]
      options?: Parameters<typeof client.ips.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIpsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ips.list.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ips.list.post>[0]
        options?: Parameters<typeof client.ips.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ips.list.post>[0]
            options?: Parameters<typeof client.ips.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ips.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIpsInfoKey() {
  return ['ips', '/ips/info', 'POST'] as const
}

export function usePostIpsInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.ips.info.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ips.info.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ips.info.post>[0]
      options?: Parameters<typeof client.ips.info.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIpsInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ips.info.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ips.info.post>[0]
        options?: Parameters<typeof client.ips.info.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ips.info.post>[0]
            options?: Parameters<typeof client.ips.info.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ips.info.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIpsProvisionKey() {
  return ['ips', '/ips/provision', 'POST'] as const
}

export function usePostIpsProvision<
  TError = Exclude<Awaited<ReturnType<typeof client.ips.provision.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ips.provision.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ips.provision.post>[0]
      options?: Parameters<typeof client.ips.provision.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIpsProvisionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ips.provision.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ips.provision.post>[0]
        options?: Parameters<typeof client.ips.provision.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ips.provision.post>[0]
            options?: Parameters<typeof client.ips.provision.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ips.provision.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIpsStartWarmupKey() {
  return ['ips', '/ips/start-warmup', 'POST'] as const
}

export function usePostIpsStartWarmup<
  TError = Exclude<Awaited<ReturnType<(typeof client.ips)['start-warmup']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ips)['start-warmup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.ips)['start-warmup']['post']>[0]
      options?: Parameters<(typeof client.ips)['start-warmup']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIpsStartWarmupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.ips)['start-warmup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.ips)['start-warmup']['post']>[0]
        options?: Parameters<(typeof client.ips)['start-warmup']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.ips)['start-warmup']['post']>[0]
            options?: Parameters<(typeof client.ips)['start-warmup']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ips['start-warmup'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIpsCancelWarmupKey() {
  return ['ips', '/ips/cancel-warmup', 'POST'] as const
}

export function usePostIpsCancelWarmup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ips)['cancel-warmup']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ips)['cancel-warmup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.ips)['cancel-warmup']['post']>[0]
      options?: Parameters<(typeof client.ips)['cancel-warmup']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIpsCancelWarmupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.ips)['cancel-warmup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.ips)['cancel-warmup']['post']>[0]
        options?: Parameters<(typeof client.ips)['cancel-warmup']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.ips)['cancel-warmup']['post']>[0]
            options?: Parameters<(typeof client.ips)['cancel-warmup']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ips['cancel-warmup'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIpsSetPoolKey() {
  return ['ips', '/ips/set-pool', 'POST'] as const
}

export function usePostIpsSetPool<
  TError = Exclude<Awaited<ReturnType<(typeof client.ips)['set-pool']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client.ips)['set-pool']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.ips)['set-pool']['post']>[0]
      options?: Parameters<(typeof client.ips)['set-pool']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIpsSetPoolKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.ips)['set-pool']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.ips)['set-pool']['post']>[0]
        options?: Parameters<(typeof client.ips)['set-pool']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.ips)['set-pool']['post']>[0]
            options?: Parameters<(typeof client.ips)['set-pool']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ips['set-pool'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIpsDeleteKey() {
  return ['ips', '/ips/delete', 'POST'] as const
}

export function usePostIpsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.ips.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ips.delete.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ips.delete.post>[0]
      options?: Parameters<typeof client.ips.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIpsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ips.delete.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ips.delete.post>[0]
        options?: Parameters<typeof client.ips.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ips.delete.post>[0]
            options?: Parameters<typeof client.ips.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ips.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIpsListPoolsKey() {
  return ['ips', '/ips/list-pools', 'POST'] as const
}

export function usePostIpsListPools<
  TError = Exclude<Awaited<ReturnType<(typeof client.ips)['list-pools']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ips)['list-pools']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.ips)['list-pools']['post']>[0]
      options?: Parameters<(typeof client.ips)['list-pools']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIpsListPoolsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.ips)['list-pools']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.ips)['list-pools']['post']>[0]
        options?: Parameters<(typeof client.ips)['list-pools']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.ips)['list-pools']['post']>[0]
            options?: Parameters<(typeof client.ips)['list-pools']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ips['list-pools'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIpsPoolInfoKey() {
  return ['ips', '/ips/pool-info', 'POST'] as const
}

export function usePostIpsPoolInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client.ips)['pool-info']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client.ips)['pool-info']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.ips)['pool-info']['post']>[0]
      options?: Parameters<(typeof client.ips)['pool-info']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIpsPoolInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.ips)['pool-info']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.ips)['pool-info']['post']>[0]
        options?: Parameters<(typeof client.ips)['pool-info']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.ips)['pool-info']['post']>[0]
            options?: Parameters<(typeof client.ips)['pool-info']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ips['pool-info'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIpsCreatePoolKey() {
  return ['ips', '/ips/create-pool', 'POST'] as const
}

export function usePostIpsCreatePool<
  TError = Exclude<Awaited<ReturnType<(typeof client.ips)['create-pool']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ips)['create-pool']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.ips)['create-pool']['post']>[0]
      options?: Parameters<(typeof client.ips)['create-pool']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIpsCreatePoolKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.ips)['create-pool']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.ips)['create-pool']['post']>[0]
        options?: Parameters<(typeof client.ips)['create-pool']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.ips)['create-pool']['post']>[0]
            options?: Parameters<(typeof client.ips)['create-pool']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ips['create-pool'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIpsDeletePoolKey() {
  return ['ips', '/ips/delete-pool', 'POST'] as const
}

export function usePostIpsDeletePool<
  TError = Exclude<Awaited<ReturnType<(typeof client.ips)['delete-pool']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ips)['delete-pool']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.ips)['delete-pool']['post']>[0]
      options?: Parameters<(typeof client.ips)['delete-pool']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIpsDeletePoolKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.ips)['delete-pool']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.ips)['delete-pool']['post']>[0]
        options?: Parameters<(typeof client.ips)['delete-pool']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.ips)['delete-pool']['post']>[0]
            options?: Parameters<(typeof client.ips)['delete-pool']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ips['delete-pool'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIpsCheckCustomDnsKey() {
  return ['ips', '/ips/check-custom-dns', 'POST'] as const
}

export function usePostIpsCheckCustomDns<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ips)['check-custom-dns']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ips)['check-custom-dns']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.ips)['check-custom-dns']['post']>[0]
      options?: Parameters<(typeof client.ips)['check-custom-dns']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIpsCheckCustomDnsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.ips)['check-custom-dns']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.ips)['check-custom-dns']['post']>[0]
        options?: Parameters<(typeof client.ips)['check-custom-dns']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.ips)['check-custom-dns']['post']>[0]
            options?: Parameters<(typeof client.ips)['check-custom-dns']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ips['check-custom-dns'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostIpsSetCustomDnsKey() {
  return ['ips', '/ips/set-custom-dns', 'POST'] as const
}

export function usePostIpsSetCustomDns<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ips)['set-custom-dns']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ips)['set-custom-dns']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.ips)['set-custom-dns']['post']>[0]
      options?: Parameters<(typeof client.ips)['set-custom-dns']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIpsSetCustomDnsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.ips)['set-custom-dns']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.ips)['set-custom-dns']['post']>[0]
        options?: Parameters<(typeof client.ips)['set-custom-dns']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.ips)['set-custom-dns']['post']>[0]
            options?: Parameters<(typeof client.ips)['set-custom-dns']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ips['set-custom-dns'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInboundDomainsKey() {
  return ['inbound', '/inbound/domains', 'POST'] as const
}

export function usePostInboundDomains<
  TError = Exclude<Awaited<ReturnType<typeof client.inbound.domains.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.inbound.domains.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.inbound.domains.post>[0]
      options?: Parameters<typeof client.inbound.domains.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInboundDomainsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.inbound.domains.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.inbound.domains.post>[0]
        options?: Parameters<typeof client.inbound.domains.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.inbound.domains.post>[0]
            options?: Parameters<typeof client.inbound.domains.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.inbound.domains.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInboundAddDomainKey() {
  return ['inbound', '/inbound/add-domain', 'POST'] as const
}

export function usePostInboundAddDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inbound)['add-domain']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.inbound)['add-domain']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.inbound)['add-domain']['post']>[0]
      options?: Parameters<(typeof client.inbound)['add-domain']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInboundAddDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.inbound)['add-domain']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.inbound)['add-domain']['post']>[0]
        options?: Parameters<(typeof client.inbound)['add-domain']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.inbound)['add-domain']['post']>[0]
            options?: Parameters<(typeof client.inbound)['add-domain']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.inbound['add-domain'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInboundCheckDomainKey() {
  return ['inbound', '/inbound/check-domain', 'POST'] as const
}

export function usePostInboundCheckDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inbound)['check-domain']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.inbound)['check-domain']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.inbound)['check-domain']['post']>[0]
      options?: Parameters<(typeof client.inbound)['check-domain']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInboundCheckDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.inbound)['check-domain']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.inbound)['check-domain']['post']>[0]
        options?: Parameters<(typeof client.inbound)['check-domain']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.inbound)['check-domain']['post']>[0]
            options?: Parameters<(typeof client.inbound)['check-domain']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.inbound['check-domain'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInboundDeleteDomainKey() {
  return ['inbound', '/inbound/delete-domain', 'POST'] as const
}

export function usePostInboundDeleteDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inbound)['delete-domain']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.inbound)['delete-domain']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.inbound)['delete-domain']['post']>[0]
      options?: Parameters<(typeof client.inbound)['delete-domain']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInboundDeleteDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.inbound)['delete-domain']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.inbound)['delete-domain']['post']>[0]
        options?: Parameters<(typeof client.inbound)['delete-domain']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.inbound)['delete-domain']['post']>[0]
            options?: Parameters<(typeof client.inbound)['delete-domain']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.inbound['delete-domain'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInboundRoutesKey() {
  return ['inbound', '/inbound/routes', 'POST'] as const
}

export function usePostInboundRoutes<
  TError = Exclude<Awaited<ReturnType<typeof client.inbound.routes.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.inbound.routes.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.inbound.routes.post>[0]
      options?: Parameters<typeof client.inbound.routes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInboundRoutesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.inbound.routes.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.inbound.routes.post>[0]
        options?: Parameters<typeof client.inbound.routes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.inbound.routes.post>[0]
            options?: Parameters<typeof client.inbound.routes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.inbound.routes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInboundAddRouteKey() {
  return ['inbound', '/inbound/add-route', 'POST'] as const
}

export function usePostInboundAddRoute<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inbound)['add-route']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.inbound)['add-route']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.inbound)['add-route']['post']>[0]
      options?: Parameters<(typeof client.inbound)['add-route']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInboundAddRouteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.inbound)['add-route']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.inbound)['add-route']['post']>[0]
        options?: Parameters<(typeof client.inbound)['add-route']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.inbound)['add-route']['post']>[0]
            options?: Parameters<(typeof client.inbound)['add-route']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.inbound['add-route'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInboundUpdateRouteKey() {
  return ['inbound', '/inbound/update-route', 'POST'] as const
}

export function usePostInboundUpdateRoute<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inbound)['update-route']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.inbound)['update-route']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.inbound)['update-route']['post']>[0]
      options?: Parameters<(typeof client.inbound)['update-route']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInboundUpdateRouteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.inbound)['update-route']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.inbound)['update-route']['post']>[0]
        options?: Parameters<(typeof client.inbound)['update-route']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.inbound)['update-route']['post']>[0]
            options?: Parameters<(typeof client.inbound)['update-route']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.inbound['update-route'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInboundDeleteRouteKey() {
  return ['inbound', '/inbound/delete-route', 'POST'] as const
}

export function usePostInboundDeleteRoute<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inbound)['delete-route']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.inbound)['delete-route']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.inbound)['delete-route']['post']>[0]
      options?: Parameters<(typeof client.inbound)['delete-route']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInboundDeleteRouteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.inbound)['delete-route']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.inbound)['delete-route']['post']>[0]
        options?: Parameters<(typeof client.inbound)['delete-route']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.inbound)['delete-route']['post']>[0]
            options?: Parameters<(typeof client.inbound)['delete-route']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.inbound['delete-route'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostInboundSendRawKey() {
  return ['inbound', '/inbound/send-raw', 'POST'] as const
}

export function usePostInboundSendRaw<
  TError = Exclude<Awaited<ReturnType<(typeof client.inbound)['send-raw']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.inbound)['send-raw']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.inbound)['send-raw']['post']>[0]
      options?: Parameters<(typeof client.inbound)['send-raw']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInboundSendRawKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.inbound)['send-raw']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.inbound)['send-raw']['post']>[0]
        options?: Parameters<(typeof client.inbound)['send-raw']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.inbound)['send-raw']['post']>[0]
            options?: Parameters<(typeof client.inbound)['send-raw']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.inbound['send-raw'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMctemplatesInfoKey() {
  return ['mctemplates', '/mctemplates/info', 'POST'] as const
}

export function usePostMctemplatesInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.mctemplates.info.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.mctemplates.info.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.mctemplates.info.post>[0]
      options?: Parameters<typeof client.mctemplates.info.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMctemplatesInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.mctemplates.info.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.mctemplates.info.post>[0]
        options?: Parameters<typeof client.mctemplates.info.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.mctemplates.info.post>[0]
            options?: Parameters<typeof client.mctemplates.info.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.mctemplates.info.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMctemplatesListKey() {
  return ['mctemplates', '/mctemplates/list', 'POST'] as const
}

export function usePostMctemplatesList<
  TError = Exclude<Awaited<ReturnType<typeof client.mctemplates.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.mctemplates.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.mctemplates.list.post>[0]
      options?: Parameters<typeof client.mctemplates.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMctemplatesListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.mctemplates.list.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.mctemplates.list.post>[0]
        options?: Parameters<typeof client.mctemplates.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.mctemplates.list.post>[0]
            options?: Parameters<typeof client.mctemplates.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.mctemplates.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMctemplatesRenderKey() {
  return ['mctemplates', '/mctemplates/render', 'POST'] as const
}

export function usePostMctemplatesRender<
  TError = Exclude<Awaited<ReturnType<typeof client.mctemplates.render.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.mctemplates.render.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.mctemplates.render.post>[0]
      options?: Parameters<typeof client.mctemplates.render.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMctemplatesRenderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.mctemplates.render.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.mctemplates.render.post>[0]
        options?: Parameters<typeof client.mctemplates.render.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.mctemplates.render.post>[0]
            options?: Parameters<typeof client.mctemplates.render.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.mctemplates.render.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMctemplatesTimeSeriesKey() {
  return ['mctemplates', '/mctemplates/time-series', 'POST'] as const
}

export function usePostMctemplatesTimeSeries<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.mctemplates)['time-series']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.mctemplates)['time-series']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.mctemplates)['time-series']['post']>[0]
      options?: Parameters<(typeof client.mctemplates)['time-series']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMctemplatesTimeSeriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.mctemplates)['time-series']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.mctemplates)['time-series']['post']>[0]
        options?: Parameters<(typeof client.mctemplates)['time-series']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.mctemplates)['time-series']['post']>[0]
            options?: Parameters<(typeof client.mctemplates)['time-series']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.mctemplates['time-series'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMessagesSendKey() {
  return ['messages', '/messages/send', 'POST'] as const
}

export function usePostMessagesSend<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.send.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.messages.send.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.messages.send.post>[0]
      options?: Parameters<typeof client.messages.send.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagesSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.messages.send.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.messages.send.post>[0]
        options?: Parameters<typeof client.messages.send.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.messages.send.post>[0]
            options?: Parameters<typeof client.messages.send.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.messages.send.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMessagesSendTemplateKey() {
  return ['messages', '/messages/send-template', 'POST'] as const
}

export function usePostMessagesSendTemplate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.messages)['send-template']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.messages)['send-template']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.messages)['send-template']['post']>[0]
      options?: Parameters<(typeof client.messages)['send-template']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagesSendTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.messages)['send-template']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.messages)['send-template']['post']>[0]
        options?: Parameters<(typeof client.messages)['send-template']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.messages)['send-template']['post']>[0]
            options?: Parameters<(typeof client.messages)['send-template']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.messages['send-template'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMessagesSendMcTemplateKey() {
  return ['messages', '/messages/send-mc-template', 'POST'] as const
}

export function usePostMessagesSendMcTemplate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.messages)['send-mc-template']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.messages)['send-mc-template']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.messages)['send-mc-template']['post']>[0]
      options?: Parameters<(typeof client.messages)['send-mc-template']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagesSendMcTemplateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.messages)['send-mc-template']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.messages)['send-mc-template']['post']>[0]
        options?: Parameters<(typeof client.messages)['send-mc-template']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.messages)['send-mc-template']['post']>[0]
            options?: Parameters<(typeof client.messages)['send-mc-template']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.messages['send-mc-template'].post(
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

export function getPostMessagesSearchKey() {
  return ['messages', '/messages/search', 'POST'] as const
}

export function usePostMessagesSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.messages.search.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.messages.search.post>[0]
      options?: Parameters<typeof client.messages.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagesSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.messages.search.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.messages.search.post>[0]
        options?: Parameters<typeof client.messages.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.messages.search.post>[0]
            options?: Parameters<typeof client.messages.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.messages.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMessagesSearchTimeSeriesKey() {
  return ['messages', '/messages/search-time-series', 'POST'] as const
}

export function usePostMessagesSearchTimeSeries<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.messages)['search-time-series']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.messages)['search-time-series']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.messages)['search-time-series']['post']>[0]
      options?: Parameters<(typeof client.messages)['search-time-series']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagesSearchTimeSeriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.messages)['search-time-series']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.messages)['search-time-series']['post']>[0]
        options?: Parameters<(typeof client.messages)['search-time-series']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.messages)['search-time-series']['post']>[0]
            options?: Parameters<(typeof client.messages)['search-time-series']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.messages['search-time-series'].post(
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

export function getPostMessagesInfoKey() {
  return ['messages', '/messages/info', 'POST'] as const
}

export function usePostMessagesInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.info.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.messages.info.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.messages.info.post>[0]
      options?: Parameters<typeof client.messages.info.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagesInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.messages.info.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.messages.info.post>[0]
        options?: Parameters<typeof client.messages.info.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.messages.info.post>[0]
            options?: Parameters<typeof client.messages.info.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.messages.info.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMessagesContentKey() {
  return ['messages', '/messages/content', 'POST'] as const
}

export function usePostMessagesContent<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.content.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.messages.content.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.messages.content.post>[0]
      options?: Parameters<typeof client.messages.content.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagesContentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.messages.content.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.messages.content.post>[0]
        options?: Parameters<typeof client.messages.content.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.messages.content.post>[0]
            options?: Parameters<typeof client.messages.content.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.messages.content.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMessagesParseKey() {
  return ['messages', '/messages/parse', 'POST'] as const
}

export function usePostMessagesParse<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.parse.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.messages.parse.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.messages.parse.post>[0]
      options?: Parameters<typeof client.messages.parse.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagesParseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.messages.parse.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.messages.parse.post>[0]
        options?: Parameters<typeof client.messages.parse.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.messages.parse.post>[0]
            options?: Parameters<typeof client.messages.parse.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.messages.parse.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMessagesSendRawKey() {
  return ['messages', '/messages/send-raw', 'POST'] as const
}

export function usePostMessagesSendRaw<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.messages)['send-raw']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.messages)['send-raw']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.messages)['send-raw']['post']>[0]
      options?: Parameters<(typeof client.messages)['send-raw']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagesSendRawKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.messages)['send-raw']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.messages)['send-raw']['post']>[0]
        options?: Parameters<(typeof client.messages)['send-raw']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.messages)['send-raw']['post']>[0]
            options?: Parameters<(typeof client.messages)['send-raw']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.messages['send-raw'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMessagesListScheduledKey() {
  return ['messages', '/messages/list-scheduled', 'POST'] as const
}

export function usePostMessagesListScheduled<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.messages)['list-scheduled']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.messages)['list-scheduled']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.messages)['list-scheduled']['post']>[0]
      options?: Parameters<(typeof client.messages)['list-scheduled']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagesListScheduledKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.messages)['list-scheduled']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.messages)['list-scheduled']['post']>[0]
        options?: Parameters<(typeof client.messages)['list-scheduled']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.messages)['list-scheduled']['post']>[0]
            options?: Parameters<(typeof client.messages)['list-scheduled']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.messages['list-scheduled'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMessagesCancelScheduledKey() {
  return ['messages', '/messages/cancel-scheduled', 'POST'] as const
}

export function usePostMessagesCancelScheduled<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.messages)['cancel-scheduled']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.messages)['cancel-scheduled']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.messages)['cancel-scheduled']['post']>[0]
      options?: Parameters<(typeof client.messages)['cancel-scheduled']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagesCancelScheduledKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.messages)['cancel-scheduled']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.messages)['cancel-scheduled']['post']>[0]
        options?: Parameters<(typeof client.messages)['cancel-scheduled']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.messages)['cancel-scheduled']['post']>[0]
            options?: Parameters<(typeof client.messages)['cancel-scheduled']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.messages['cancel-scheduled'].post(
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

export function getPostMessagesRescheduleKey() {
  return ['messages', '/messages/reschedule', 'POST'] as const
}

export function usePostMessagesReschedule<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.reschedule.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.messages.reschedule.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.messages.reschedule.post>[0]
      options?: Parameters<typeof client.messages.reschedule.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagesRescheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.messages.reschedule.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.messages.reschedule.post>[0]
        options?: Parameters<typeof client.messages.reschedule.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.messages.reschedule.post>[0]
            options?: Parameters<typeof client.messages.reschedule.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.messages.reschedule.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMessagesSendSmsKey() {
  return ['messages', '/messages/send-sms', 'POST'] as const
}

export function usePostMessagesSendSms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.messages)['send-sms']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.messages)['send-sms']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.messages)['send-sms']['post']>[0]
      options?: Parameters<(typeof client.messages)['send-sms']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMessagesSendSmsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.messages)['send-sms']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.messages)['send-sms']['post']>[0]
        options?: Parameters<(typeof client.messages)['send-sms']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.messages)['send-sms']['post']>[0]
            options?: Parameters<(typeof client.messages)['send-sms']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.messages['send-sms'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMetadataListKey() {
  return ['metadata', '/metadata/list', 'POST'] as const
}

export function usePostMetadataList<
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.metadata.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.metadata.list.post>[0]
      options?: Parameters<typeof client.metadata.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMetadataListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.metadata.list.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.metadata.list.post>[0]
        options?: Parameters<typeof client.metadata.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.metadata.list.post>[0]
            options?: Parameters<typeof client.metadata.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.metadata.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMetadataAddKey() {
  return ['metadata', '/metadata/add', 'POST'] as const
}

export function usePostMetadataAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.add.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.metadata.add.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.metadata.add.post>[0]
      options?: Parameters<typeof client.metadata.add.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMetadataAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.metadata.add.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.metadata.add.post>[0]
        options?: Parameters<typeof client.metadata.add.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.metadata.add.post>[0]
            options?: Parameters<typeof client.metadata.add.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.metadata.add.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMetadataUpdateKey() {
  return ['metadata', '/metadata/update', 'POST'] as const
}

export function usePostMetadataUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.update.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.metadata.update.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.metadata.update.post>[0]
      options?: Parameters<typeof client.metadata.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMetadataUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.metadata.update.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.metadata.update.post>[0]
        options?: Parameters<typeof client.metadata.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.metadata.update.post>[0]
            options?: Parameters<typeof client.metadata.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.metadata.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostMetadataDeleteKey() {
  return ['metadata', '/metadata/delete', 'POST'] as const
}

export function usePostMetadataDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.metadata.delete.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.metadata.delete.post>[0]
      options?: Parameters<typeof client.metadata.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMetadataDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.metadata.delete.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.metadata.delete.post>[0]
        options?: Parameters<typeof client.metadata.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.metadata.delete.post>[0]
            options?: Parameters<typeof client.metadata.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.metadata.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRejectsAddKey() {
  return ['rejects', '/rejects/add', 'POST'] as const
}

export function usePostRejectsAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.rejects.add.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.rejects.add.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.rejects.add.post>[0]
      options?: Parameters<typeof client.rejects.add.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRejectsAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.rejects.add.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.rejects.add.post>[0]
        options?: Parameters<typeof client.rejects.add.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.rejects.add.post>[0]
            options?: Parameters<typeof client.rejects.add.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.rejects.add.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRejectsAddSmsKey() {
  return ['rejects', '/rejects/add-sms', 'POST'] as const
}

export function usePostRejectsAddSms<
  TError = Exclude<Awaited<ReturnType<(typeof client.rejects)['add-sms']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.rejects)['add-sms']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.rejects)['add-sms']['post']>[0]
      options?: Parameters<(typeof client.rejects)['add-sms']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRejectsAddSmsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.rejects)['add-sms']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.rejects)['add-sms']['post']>[0]
        options?: Parameters<(typeof client.rejects)['add-sms']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.rejects)['add-sms']['post']>[0]
            options?: Parameters<(typeof client.rejects)['add-sms']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.rejects['add-sms'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRejectsListKey() {
  return ['rejects', '/rejects/list', 'POST'] as const
}

export function usePostRejectsList<
  TError = Exclude<Awaited<ReturnType<typeof client.rejects.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.rejects.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.rejects.list.post>[0]
      options?: Parameters<typeof client.rejects.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRejectsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.rejects.list.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.rejects.list.post>[0]
        options?: Parameters<typeof client.rejects.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.rejects.list.post>[0]
            options?: Parameters<typeof client.rejects.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.rejects.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRejectsListSmsKey() {
  return ['rejects', '/rejects/list-sms', 'POST'] as const
}

export function usePostRejectsListSms<
  TError = Exclude<Awaited<ReturnType<(typeof client.rejects)['list-sms']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.rejects)['list-sms']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.rejects)['list-sms']['post']>[0]
      options?: Parameters<(typeof client.rejects)['list-sms']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRejectsListSmsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.rejects)['list-sms']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.rejects)['list-sms']['post']>[0]
        options?: Parameters<(typeof client.rejects)['list-sms']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.rejects)['list-sms']['post']>[0]
            options?: Parameters<(typeof client.rejects)['list-sms']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.rejects['list-sms'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRejectsDeleteKey() {
  return ['rejects', '/rejects/delete', 'POST'] as const
}

export function usePostRejectsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.rejects.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.rejects.delete.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.rejects.delete.post>[0]
      options?: Parameters<typeof client.rejects.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRejectsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.rejects.delete.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.rejects.delete.post>[0]
        options?: Parameters<typeof client.rejects.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.rejects.delete.post>[0]
            options?: Parameters<typeof client.rejects.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.rejects.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRejectsDeleteSmsKey() {
  return ['rejects', '/rejects/delete-sms', 'POST'] as const
}

export function usePostRejectsDeleteSms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.rejects)['delete-sms']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.rejects)['delete-sms']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.rejects)['delete-sms']['post']>[0]
      options?: Parameters<(typeof client.rejects)['delete-sms']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRejectsDeleteSmsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.rejects)['delete-sms']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.rejects)['delete-sms']['post']>[0]
        options?: Parameters<(typeof client.rejects)['delete-sms']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.rejects)['delete-sms']['post']>[0]
            options?: Parameters<(typeof client.rejects)['delete-sms']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.rejects['delete-sms'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSendersListKey() {
  return ['senders', '/senders/list', 'POST'] as const
}

export function usePostSendersList<
  TError = Exclude<Awaited<ReturnType<typeof client.senders.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.senders.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.senders.list.post>[0]
      options?: Parameters<typeof client.senders.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSendersListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.senders.list.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.senders.list.post>[0]
        options?: Parameters<typeof client.senders.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.senders.list.post>[0]
            options?: Parameters<typeof client.senders.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.senders.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSendersDomainsKey() {
  return ['senders', '/senders/domains', 'POST'] as const
}

export function usePostSendersDomains<
  TError = Exclude<Awaited<ReturnType<typeof client.senders.domains.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.senders.domains.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.senders.domains.post>[0]
      options?: Parameters<typeof client.senders.domains.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSendersDomainsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.senders.domains.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.senders.domains.post>[0]
        options?: Parameters<typeof client.senders.domains.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.senders.domains.post>[0]
            options?: Parameters<typeof client.senders.domains.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.senders.domains.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSendersAddDomainKey() {
  return ['senders', '/senders/add-domain', 'POST'] as const
}

export function usePostSendersAddDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.senders)['add-domain']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.senders)['add-domain']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.senders)['add-domain']['post']>[0]
      options?: Parameters<(typeof client.senders)['add-domain']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSendersAddDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.senders)['add-domain']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.senders)['add-domain']['post']>[0]
        options?: Parameters<(typeof client.senders)['add-domain']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.senders)['add-domain']['post']>[0]
            options?: Parameters<(typeof client.senders)['add-domain']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.senders['add-domain'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSendersCheckDomainKey() {
  return ['senders', '/senders/check-domain', 'POST'] as const
}

export function usePostSendersCheckDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.senders)['check-domain']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.senders)['check-domain']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.senders)['check-domain']['post']>[0]
      options?: Parameters<(typeof client.senders)['check-domain']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSendersCheckDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.senders)['check-domain']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.senders)['check-domain']['post']>[0]
        options?: Parameters<(typeof client.senders)['check-domain']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.senders)['check-domain']['post']>[0]
            options?: Parameters<(typeof client.senders)['check-domain']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.senders['check-domain'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSendersVerifyDomainKey() {
  return ['senders', '/senders/verify-domain', 'POST'] as const
}

export function usePostSendersVerifyDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.senders)['verify-domain']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.senders)['verify-domain']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.senders)['verify-domain']['post']>[0]
      options?: Parameters<(typeof client.senders)['verify-domain']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSendersVerifyDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.senders)['verify-domain']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.senders)['verify-domain']['post']>[0]
        options?: Parameters<(typeof client.senders)['verify-domain']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.senders)['verify-domain']['post']>[0]
            options?: Parameters<(typeof client.senders)['verify-domain']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.senders['verify-domain'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSendersInfoKey() {
  return ['senders', '/senders/info', 'POST'] as const
}

export function usePostSendersInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.senders.info.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.senders.info.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.senders.info.post>[0]
      options?: Parameters<typeof client.senders.info.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSendersInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.senders.info.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.senders.info.post>[0]
        options?: Parameters<typeof client.senders.info.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.senders.info.post>[0]
            options?: Parameters<typeof client.senders.info.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.senders.info.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSendersTimeSeriesKey() {
  return ['senders', '/senders/time-series', 'POST'] as const
}

export function usePostSendersTimeSeries<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.senders)['time-series']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.senders)['time-series']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.senders)['time-series']['post']>[0]
      options?: Parameters<(typeof client.senders)['time-series']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSendersTimeSeriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.senders)['time-series']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.senders)['time-series']['post']>[0]
        options?: Parameters<(typeof client.senders)['time-series']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.senders)['time-series']['post']>[0]
            options?: Parameters<(typeof client.senders)['time-series']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.senders['time-series'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSendersDeleteDomainKey() {
  return ['senders', '/senders/delete-domain', 'POST'] as const
}

export function usePostSendersDeleteDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.senders)['delete-domain']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.senders)['delete-domain']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.senders)['delete-domain']['post']>[0]
      options?: Parameters<(typeof client.senders)['delete-domain']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSendersDeleteDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.senders)['delete-domain']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.senders)['delete-domain']['post']>[0]
        options?: Parameters<(typeof client.senders)['delete-domain']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.senders)['delete-domain']['post']>[0]
            options?: Parameters<(typeof client.senders)['delete-domain']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.senders['delete-domain'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSubaccountsListKey() {
  return ['subaccounts', '/subaccounts/list', 'POST'] as const
}

export function usePostSubaccountsList<
  TError = Exclude<Awaited<ReturnType<typeof client.subaccounts.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.subaccounts.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.subaccounts.list.post>[0]
      options?: Parameters<typeof client.subaccounts.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSubaccountsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.subaccounts.list.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.subaccounts.list.post>[0]
        options?: Parameters<typeof client.subaccounts.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.subaccounts.list.post>[0]
            options?: Parameters<typeof client.subaccounts.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.subaccounts.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSubaccountsAddKey() {
  return ['subaccounts', '/subaccounts/add', 'POST'] as const
}

export function usePostSubaccountsAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.subaccounts.add.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.subaccounts.add.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.subaccounts.add.post>[0]
      options?: Parameters<typeof client.subaccounts.add.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSubaccountsAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.subaccounts.add.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.subaccounts.add.post>[0]
        options?: Parameters<typeof client.subaccounts.add.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.subaccounts.add.post>[0]
            options?: Parameters<typeof client.subaccounts.add.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.subaccounts.add.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSubaccountsInfoKey() {
  return ['subaccounts', '/subaccounts/info', 'POST'] as const
}

export function usePostSubaccountsInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.subaccounts.info.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.subaccounts.info.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.subaccounts.info.post>[0]
      options?: Parameters<typeof client.subaccounts.info.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSubaccountsInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.subaccounts.info.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.subaccounts.info.post>[0]
        options?: Parameters<typeof client.subaccounts.info.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.subaccounts.info.post>[0]
            options?: Parameters<typeof client.subaccounts.info.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.subaccounts.info.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSubaccountsUpdateKey() {
  return ['subaccounts', '/subaccounts/update', 'POST'] as const
}

export function usePostSubaccountsUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.subaccounts.update.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.subaccounts.update.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.subaccounts.update.post>[0]
      options?: Parameters<typeof client.subaccounts.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSubaccountsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.subaccounts.update.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.subaccounts.update.post>[0]
        options?: Parameters<typeof client.subaccounts.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.subaccounts.update.post>[0]
            options?: Parameters<typeof client.subaccounts.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.subaccounts.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSubaccountsDeleteKey() {
  return ['subaccounts', '/subaccounts/delete', 'POST'] as const
}

export function usePostSubaccountsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.subaccounts.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.subaccounts.delete.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.subaccounts.delete.post>[0]
      options?: Parameters<typeof client.subaccounts.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSubaccountsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.subaccounts.delete.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.subaccounts.delete.post>[0]
        options?: Parameters<typeof client.subaccounts.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.subaccounts.delete.post>[0]
            options?: Parameters<typeof client.subaccounts.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.subaccounts.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSubaccountsPauseKey() {
  return ['subaccounts', '/subaccounts/pause', 'POST'] as const
}

export function usePostSubaccountsPause<
  TError = Exclude<Awaited<ReturnType<typeof client.subaccounts.pause.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.subaccounts.pause.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.subaccounts.pause.post>[0]
      options?: Parameters<typeof client.subaccounts.pause.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSubaccountsPauseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.subaccounts.pause.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.subaccounts.pause.post>[0]
        options?: Parameters<typeof client.subaccounts.pause.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.subaccounts.pause.post>[0]
            options?: Parameters<typeof client.subaccounts.pause.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.subaccounts.pause.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSubaccountsResumeKey() {
  return ['subaccounts', '/subaccounts/resume', 'POST'] as const
}

export function usePostSubaccountsResume<
  TError = Exclude<Awaited<ReturnType<typeof client.subaccounts.resume.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.subaccounts.resume.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.subaccounts.resume.post>[0]
      options?: Parameters<typeof client.subaccounts.resume.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSubaccountsResumeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.subaccounts.resume.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.subaccounts.resume.post>[0]
        options?: Parameters<typeof client.subaccounts.resume.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.subaccounts.resume.post>[0]
            options?: Parameters<typeof client.subaccounts.resume.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.subaccounts.resume.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTagsListKey() {
  return ['tags', '/tags/list', 'POST'] as const
}

export function usePostTagsList<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tags.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tags.list.post>[0]
      options?: Parameters<typeof client.tags.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tags.list.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tags.list.post>[0]
        options?: Parameters<typeof client.tags.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tags.list.post>[0]
            options?: Parameters<typeof client.tags.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tags.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTagsDeleteKey() {
  return ['tags', '/tags/delete', 'POST'] as const
}

export function usePostTagsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tags.delete.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tags.delete.post>[0]
      options?: Parameters<typeof client.tags.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tags.delete.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tags.delete.post>[0]
        options?: Parameters<typeof client.tags.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tags.delete.post>[0]
            options?: Parameters<typeof client.tags.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tags.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTagsInfoKey() {
  return ['tags', '/tags/info', 'POST'] as const
}

export function usePostTagsInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.info.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tags.info.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tags.info.post>[0]
      options?: Parameters<typeof client.tags.info.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagsInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tags.info.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tags.info.post>[0]
        options?: Parameters<typeof client.tags.info.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tags.info.post>[0]
            options?: Parameters<typeof client.tags.info.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tags.info.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTagsTimeSeriesKey() {
  return ['tags', '/tags/time-series', 'POST'] as const
}

export function usePostTagsTimeSeries<
  TError = Exclude<Awaited<ReturnType<(typeof client.tags)['time-series']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.tags)['time-series']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.tags)['time-series']['post']>[0]
      options?: Parameters<(typeof client.tags)['time-series']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagsTimeSeriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.tags)['time-series']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.tags)['time-series']['post']>[0]
        options?: Parameters<(typeof client.tags)['time-series']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.tags)['time-series']['post']>[0]
            options?: Parameters<(typeof client.tags)['time-series']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tags['time-series'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTagsAllTimeSeriesKey() {
  return ['tags', '/tags/all-time-series', 'POST'] as const
}

export function usePostTagsAllTimeSeries<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tags)['all-time-series']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.tags)['all-time-series']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.tags)['all-time-series']['post']>[0]
      options?: Parameters<(typeof client.tags)['all-time-series']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagsAllTimeSeriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.tags)['all-time-series']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.tags)['all-time-series']['post']>[0]
        options?: Parameters<(typeof client.tags)['all-time-series']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.tags)['all-time-series']['post']>[0]
            options?: Parameters<(typeof client.tags)['all-time-series']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tags['all-time-series'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTemplatesAddKey() {
  return ['templates', '/templates/add', 'POST'] as const
}

export function usePostTemplatesAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.add.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.templates.add.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.templates.add.post>[0]
      options?: Parameters<typeof client.templates.add.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTemplatesAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.templates.add.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.templates.add.post>[0]
        options?: Parameters<typeof client.templates.add.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.templates.add.post>[0]
            options?: Parameters<typeof client.templates.add.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.templates.add.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTemplatesInfoKey() {
  return ['templates', '/templates/info', 'POST'] as const
}

export function usePostTemplatesInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.info.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.templates.info.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.templates.info.post>[0]
      options?: Parameters<typeof client.templates.info.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTemplatesInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.templates.info.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.templates.info.post>[0]
        options?: Parameters<typeof client.templates.info.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.templates.info.post>[0]
            options?: Parameters<typeof client.templates.info.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.templates.info.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTemplatesUpdateKey() {
  return ['templates', '/templates/update', 'POST'] as const
}

export function usePostTemplatesUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.update.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.templates.update.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.templates.update.post>[0]
      options?: Parameters<typeof client.templates.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTemplatesUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.templates.update.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.templates.update.post>[0]
        options?: Parameters<typeof client.templates.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.templates.update.post>[0]
            options?: Parameters<typeof client.templates.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.templates.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTemplatesPublishKey() {
  return ['templates', '/templates/publish', 'POST'] as const
}

export function usePostTemplatesPublish<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.publish.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.templates.publish.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.templates.publish.post>[0]
      options?: Parameters<typeof client.templates.publish.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTemplatesPublishKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.templates.publish.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.templates.publish.post>[0]
        options?: Parameters<typeof client.templates.publish.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.templates.publish.post>[0]
            options?: Parameters<typeof client.templates.publish.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.templates.publish.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTemplatesDeleteKey() {
  return ['templates', '/templates/delete', 'POST'] as const
}

export function usePostTemplatesDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.templates.delete.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.templates.delete.post>[0]
      options?: Parameters<typeof client.templates.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTemplatesDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.templates.delete.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.templates.delete.post>[0]
        options?: Parameters<typeof client.templates.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.templates.delete.post>[0]
            options?: Parameters<typeof client.templates.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.templates.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTemplatesListKey() {
  return ['templates', '/templates/list', 'POST'] as const
}

export function usePostTemplatesList<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.templates.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.templates.list.post>[0]
      options?: Parameters<typeof client.templates.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTemplatesListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.templates.list.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.templates.list.post>[0]
        options?: Parameters<typeof client.templates.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.templates.list.post>[0]
            options?: Parameters<typeof client.templates.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.templates.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTemplatesTimeSeriesKey() {
  return ['templates', '/templates/time-series', 'POST'] as const
}

export function usePostTemplatesTimeSeries<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.templates)['time-series']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.templates)['time-series']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.templates)['time-series']['post']>[0]
      options?: Parameters<(typeof client.templates)['time-series']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTemplatesTimeSeriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.templates)['time-series']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.templates)['time-series']['post']>[0]
        options?: Parameters<(typeof client.templates)['time-series']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.templates)['time-series']['post']>[0]
            options?: Parameters<(typeof client.templates)['time-series']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.templates['time-series'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTemplatesRenderKey() {
  return ['templates', '/templates/render', 'POST'] as const
}

export function usePostTemplatesRender<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.render.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.templates.render.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.templates.render.post>[0]
      options?: Parameters<typeof client.templates.render.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTemplatesRenderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.templates.render.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.templates.render.post>[0]
        options?: Parameters<typeof client.templates.render.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.templates.render.post>[0]
            options?: Parameters<typeof client.templates.render.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.templates.render.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUrlsTrackingDomainsKey() {
  return ['urls', '/urls/tracking-domains', 'POST'] as const
}

export function usePostUrlsTrackingDomains<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.urls)['tracking-domains']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.urls)['tracking-domains']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.urls)['tracking-domains']['post']>[0]
      options?: Parameters<(typeof client.urls)['tracking-domains']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUrlsTrackingDomainsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.urls)['tracking-domains']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.urls)['tracking-domains']['post']>[0]
        options?: Parameters<(typeof client.urls)['tracking-domains']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.urls)['tracking-domains']['post']>[0]
            options?: Parameters<(typeof client.urls)['tracking-domains']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.urls['tracking-domains'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUrlsAddTrackingDomainKey() {
  return ['urls', '/urls/add-tracking-domain', 'POST'] as const
}

export function usePostUrlsAddTrackingDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.urls)['add-tracking-domain']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.urls)['add-tracking-domain']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.urls)['add-tracking-domain']['post']>[0]
      options?: Parameters<(typeof client.urls)['add-tracking-domain']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUrlsAddTrackingDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.urls)['add-tracking-domain']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.urls)['add-tracking-domain']['post']>[0]
        options?: Parameters<(typeof client.urls)['add-tracking-domain']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.urls)['add-tracking-domain']['post']>[0]
            options?: Parameters<(typeof client.urls)['add-tracking-domain']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.urls['add-tracking-domain'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUrlsCheckTrackingDomainKey() {
  return ['urls', '/urls/check-tracking-domain', 'POST'] as const
}

export function usePostUrlsCheckTrackingDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.urls)['check-tracking-domain']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.urls)['check-tracking-domain']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.urls)['check-tracking-domain']['post']>[0]
      options?: Parameters<(typeof client.urls)['check-tracking-domain']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUrlsCheckTrackingDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.urls)['check-tracking-domain']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.urls)['check-tracking-domain']['post']>[0]
        options?: Parameters<(typeof client.urls)['check-tracking-domain']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.urls)['check-tracking-domain']['post']>[0]
            options?: Parameters<(typeof client.urls)['check-tracking-domain']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.urls['check-tracking-domain'].post(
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

export function getPostUrlsDeleteTrackingDomainKey() {
  return ['urls', '/urls/delete-tracking-domain', 'POST'] as const
}

export function usePostUrlsDeleteTrackingDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.urls)['delete-tracking-domain']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.urls)['delete-tracking-domain']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.urls)['delete-tracking-domain']['post']>[0]
      options?: Parameters<(typeof client.urls)['delete-tracking-domain']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUrlsDeleteTrackingDomainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.urls)['delete-tracking-domain']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.urls)['delete-tracking-domain']['post']>[0]
        options?: Parameters<(typeof client.urls)['delete-tracking-domain']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.urls)['delete-tracking-domain']['post']>[0]
            options?: Parameters<(typeof client.urls)['delete-tracking-domain']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.urls['delete-tracking-domain'].post(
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

export function getPostUsersInfoKey() {
  return ['users', '/users/info', 'POST'] as const
}

export function usePostUsersInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.users.info.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.info.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.info.post>[0]
      options?: Parameters<typeof client.users.info.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.users.info.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.info.post>[0]
        options?: Parameters<typeof client.users.info.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.info.post>[0]
            options?: Parameters<typeof client.users.info.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.info.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersPingKey() {
  return ['users', '/users/ping', 'POST'] as const
}

export function usePostUsersPing<
  TError = Exclude<Awaited<ReturnType<typeof client.users.ping.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.ping.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.ping.post>[0]
      options?: Parameters<typeof client.users.ping.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersPingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.users.ping.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.ping.post>[0]
        options?: Parameters<typeof client.users.ping.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.ping.post>[0]
            options?: Parameters<typeof client.users.ping.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.ping.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersPing2Key() {
  return ['users', '/users/ping2', 'POST'] as const
}

export function usePostUsersPing2<
  TError = Exclude<Awaited<ReturnType<typeof client.users.ping2.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.ping2.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.ping2.post>[0]
      options?: Parameters<typeof client.users.ping2.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersPing2Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.users.ping2.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.ping2.post>[0]
        options?: Parameters<typeof client.users.ping2.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.ping2.post>[0]
            options?: Parameters<typeof client.users.ping2.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.ping2.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostUsersSendersKey() {
  return ['users', '/users/senders', 'POST'] as const
}

export function usePostUsersSenders<
  TError = Exclude<Awaited<ReturnType<typeof client.users.senders.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.senders.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.senders.post>[0]
      options?: Parameters<typeof client.users.senders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersSendersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.users.senders.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.senders.post>[0]
        options?: Parameters<typeof client.users.senders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.senders.post>[0]
            options?: Parameters<typeof client.users.senders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.senders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWebhooksListKey() {
  return ['webhooks', '/webhooks/list', 'POST'] as const
}

export function usePostWebhooksList<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhooks.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.webhooks.list.post>[0]
      options?: Parameters<typeof client.webhooks.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhooksListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.webhooks.list.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.webhooks.list.post>[0]
        options?: Parameters<typeof client.webhooks.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.webhooks.list.post>[0]
            options?: Parameters<typeof client.webhooks.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWebhooksAddKey() {
  return ['webhooks', '/webhooks/add', 'POST'] as const
}

export function usePostWebhooksAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.add.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhooks.add.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.webhooks.add.post>[0]
      options?: Parameters<typeof client.webhooks.add.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhooksAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.webhooks.add.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.webhooks.add.post>[0]
        options?: Parameters<typeof client.webhooks.add.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.webhooks.add.post>[0]
            options?: Parameters<typeof client.webhooks.add.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks.add.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWebhooksInfoKey() {
  return ['webhooks', '/webhooks/info', 'POST'] as const
}

export function usePostWebhooksInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.info.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhooks.info.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.webhooks.info.post>[0]
      options?: Parameters<typeof client.webhooks.info.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhooksInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.webhooks.info.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.webhooks.info.post>[0]
        options?: Parameters<typeof client.webhooks.info.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.webhooks.info.post>[0]
            options?: Parameters<typeof client.webhooks.info.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks.info.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWebhooksUpdateKey() {
  return ['webhooks', '/webhooks/update', 'POST'] as const
}

export function usePostWebhooksUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.update.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhooks.update.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.webhooks.update.post>[0]
      options?: Parameters<typeof client.webhooks.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhooksUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.webhooks.update.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.webhooks.update.post>[0]
        options?: Parameters<typeof client.webhooks.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.webhooks.update.post>[0]
            options?: Parameters<typeof client.webhooks.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostWebhooksDeleteKey() {
  return ['webhooks', '/webhooks/delete', 'POST'] as const
}

export function usePostWebhooksDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.webhooks.delete.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.webhooks.delete.post>[0]
      options?: Parameters<typeof client.webhooks.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWebhooksDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.webhooks.delete.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.webhooks.delete.post>[0]
        options?: Parameters<typeof client.webhooks.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.webhooks.delete.post>[0]
            options?: Parameters<typeof client.webhooks.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.webhooks.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
