import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostAllowlistsAddMutationKey() {
  return ['allowlists', '/allowlists/add', 'POST'] as const
}

export function getPostAllowlistsAddMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.allowlists.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.allowlists.add.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.allowlists.add.post>[0]
      options?: Parameters<typeof client.allowlists.add.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAllowlistsAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.allowlists.add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAllowlistsAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.allowlists.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.allowlists.add.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.allowlists.add.post>[0]
            options?: Parameters<typeof client.allowlists.add.post>[1]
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
    const mutationDefaults = getPostAllowlistsAddMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAllowlistsListMutationKey() {
  return ['allowlists', '/allowlists/list', 'POST'] as const
}

export function getPostAllowlistsListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.allowlists.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.allowlists.list.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.allowlists.list.post>[0]
      options?: Parameters<typeof client.allowlists.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAllowlistsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.allowlists.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAllowlistsList<
  TError = Exclude<Awaited<ReturnType<typeof client.allowlists.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.allowlists.list.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.allowlists.list.post>[0]
            options?: Parameters<typeof client.allowlists.list.post>[1]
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
    const mutationDefaults = getPostAllowlistsListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAllowlistsDeleteMutationKey() {
  return ['allowlists', '/allowlists/delete', 'POST'] as const
}

export function getPostAllowlistsDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.allowlists.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.allowlists.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.allowlists.delete.post>[0]
      options?: Parameters<typeof client.allowlists.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAllowlistsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.allowlists.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAllowlistsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.allowlists.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.allowlists.delete.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.allowlists.delete.post>[0]
            options?: Parameters<typeof client.allowlists.delete.post>[1]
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
    const mutationDefaults = getPostAllowlistsDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostExportsInfoMutationKey() {
  return ['exports', '/exports/info', 'POST'] as const
}

export function getPostExportsInfoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.info.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.exports.info.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.exports.info.post>[0]
      options?: Parameters<typeof client.exports.info.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExportsInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.exports.info.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostExportsInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.info.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.exports.info.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.exports.info.post>[0]
            options?: Parameters<typeof client.exports.info.post>[1]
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
    const mutationDefaults = getPostExportsInfoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostExportsListMutationKey() {
  return ['exports', '/exports/list', 'POST'] as const
}

export function getPostExportsListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.exports.list.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.exports.list.post>[0]
      options?: Parameters<typeof client.exports.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExportsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.exports.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostExportsList<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.exports.list.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.exports.list.post>[0]
            options?: Parameters<typeof client.exports.list.post>[1]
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
    const mutationDefaults = getPostExportsListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostExportsRejectsMutationKey() {
  return ['exports', '/exports/rejects', 'POST'] as const
}

export function getPostExportsRejectsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.rejects.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.exports.rejects.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.exports.rejects.post>[0]
      options?: Parameters<typeof client.exports.rejects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExportsRejectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.exports.rejects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostExportsRejects<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.rejects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.exports.rejects.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.exports.rejects.post>[0]
            options?: Parameters<typeof client.exports.rejects.post>[1]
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
    const mutationDefaults = getPostExportsRejectsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostExportsWhitelistMutationKey() {
  return ['exports', '/exports/whitelist', 'POST'] as const
}

export function getPostExportsWhitelistMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.whitelist.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.exports.whitelist.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.exports.whitelist.post>[0]
      options?: Parameters<typeof client.exports.whitelist.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExportsWhitelistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.exports.whitelist.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostExportsWhitelist<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.whitelist.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.exports.whitelist.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.exports.whitelist.post>[0]
            options?: Parameters<typeof client.exports.whitelist.post>[1]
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
    const mutationDefaults = getPostExportsWhitelistMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostExportsAllowlistMutationKey() {
  return ['exports', '/exports/allowlist', 'POST'] as const
}

export function getPostExportsAllowlistMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.allowlist.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.exports.allowlist.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.exports.allowlist.post>[0]
      options?: Parameters<typeof client.exports.allowlist.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExportsAllowlistMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.exports.allowlist.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostExportsAllowlist<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.allowlist.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.exports.allowlist.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.exports.allowlist.post>[0]
            options?: Parameters<typeof client.exports.allowlist.post>[1]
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
    const mutationDefaults = getPostExportsAllowlistMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostExportsActivityMutationKey() {
  return ['exports', '/exports/activity', 'POST'] as const
}

export function getPostExportsActivityMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.activity.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.exports.activity.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.exports.activity.post>[0]
      options?: Parameters<typeof client.exports.activity.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostExportsActivityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.exports.activity.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostExportsActivity<
  TError = Exclude<Awaited<ReturnType<typeof client.exports.activity.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.exports.activity.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.exports.activity.post>[0]
            options?: Parameters<typeof client.exports.activity.post>[1]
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
    const mutationDefaults = getPostExportsActivityMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostIpsListMutationKey() {
  return ['ips', '/ips/list', 'POST'] as const
}

export function getPostIpsListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ips.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ips.list.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ips.list.post>[0]
      options?: Parameters<typeof client.ips.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIpsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ips.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIpsList<
  TError = Exclude<Awaited<ReturnType<typeof client.ips.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ips.list.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ips.list.post>[0]
            options?: Parameters<typeof client.ips.list.post>[1]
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
    const mutationDefaults = getPostIpsListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostIpsInfoMutationKey() {
  return ['ips', '/ips/info', 'POST'] as const
}

export function getPostIpsInfoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ips.info.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ips.info.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ips.info.post>[0]
      options?: Parameters<typeof client.ips.info.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIpsInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ips.info.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIpsInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.ips.info.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ips.info.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ips.info.post>[0]
            options?: Parameters<typeof client.ips.info.post>[1]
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
    const mutationDefaults = getPostIpsInfoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostIpsProvisionMutationKey() {
  return ['ips', '/ips/provision', 'POST'] as const
}

export function getPostIpsProvisionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ips.provision.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ips.provision.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ips.provision.post>[0]
      options?: Parameters<typeof client.ips.provision.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIpsProvisionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ips.provision.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIpsProvision<
  TError = Exclude<Awaited<ReturnType<typeof client.ips.provision.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ips.provision.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ips.provision.post>[0]
            options?: Parameters<typeof client.ips.provision.post>[1]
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
    const mutationDefaults = getPostIpsProvisionMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostIpsStartWarmupMutationKey() {
  return ['ips', '/ips/start-warmup', 'POST'] as const
}

export function getPostIpsStartWarmupMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.ips)['start-warmup']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ips)['start-warmup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.ips)['start-warmup']['post']>[0]
      options?: Parameters<(typeof client.ips)['start-warmup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIpsStartWarmupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ips['start-warmup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIpsStartWarmup<
  TError = Exclude<Awaited<ReturnType<(typeof client.ips)['start-warmup']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ips)['start-warmup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.ips)['start-warmup']['post']>[0]
            options?: Parameters<(typeof client.ips)['start-warmup']['post']>[1]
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
    const mutationDefaults = getPostIpsStartWarmupMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostIpsCancelWarmupMutationKey() {
  return ['ips', '/ips/cancel-warmup', 'POST'] as const
}

export function getPostIpsCancelWarmupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ips)['cancel-warmup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ips)['cancel-warmup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.ips)['cancel-warmup']['post']>[0]
      options?: Parameters<(typeof client.ips)['cancel-warmup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIpsCancelWarmupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ips['cancel-warmup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIpsCancelWarmup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ips)['cancel-warmup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ips)['cancel-warmup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.ips)['cancel-warmup']['post']>[0]
            options?: Parameters<(typeof client.ips)['cancel-warmup']['post']>[1]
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
    const mutationDefaults = getPostIpsCancelWarmupMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostIpsSetPoolMutationKey() {
  return ['ips', '/ips/set-pool', 'POST'] as const
}

export function getPostIpsSetPoolMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.ips)['set-pool']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client.ips)['set-pool']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client.ips)['set-pool']['post']>[0]
      options?: Parameters<(typeof client.ips)['set-pool']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIpsSetPoolMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ips['set-pool'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIpsSetPool<
  TError = Exclude<Awaited<ReturnType<(typeof client.ips)['set-pool']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ips)['set-pool']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.ips)['set-pool']['post']>[0]
            options?: Parameters<(typeof client.ips)['set-pool']['post']>[1]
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
    const mutationDefaults = getPostIpsSetPoolMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostIpsDeleteMutationKey() {
  return ['ips', '/ips/delete', 'POST'] as const
}

export function getPostIpsDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ips.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ips.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ips.delete.post>[0]
      options?: Parameters<typeof client.ips.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIpsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ips.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIpsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.ips.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ips.delete.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ips.delete.post>[0]
            options?: Parameters<typeof client.ips.delete.post>[1]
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
    const mutationDefaults = getPostIpsDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostIpsListPoolsMutationKey() {
  return ['ips', '/ips/list-pools', 'POST'] as const
}

export function getPostIpsListPoolsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.ips)['list-pools']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ips)['list-pools']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.ips)['list-pools']['post']>[0]
      options?: Parameters<(typeof client.ips)['list-pools']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIpsListPoolsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ips['list-pools'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIpsListPools<
  TError = Exclude<Awaited<ReturnType<(typeof client.ips)['list-pools']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ips)['list-pools']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.ips)['list-pools']['post']>[0]
            options?: Parameters<(typeof client.ips)['list-pools']['post']>[1]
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
    const mutationDefaults = getPostIpsListPoolsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostIpsPoolInfoMutationKey() {
  return ['ips', '/ips/pool-info', 'POST'] as const
}

export function getPostIpsPoolInfoMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.ips)['pool-info']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client.ips)['pool-info']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client.ips)['pool-info']['post']>[0]
      options?: Parameters<(typeof client.ips)['pool-info']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIpsPoolInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ips['pool-info'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIpsPoolInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client.ips)['pool-info']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ips)['pool-info']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.ips)['pool-info']['post']>[0]
            options?: Parameters<(typeof client.ips)['pool-info']['post']>[1]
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
    const mutationDefaults = getPostIpsPoolInfoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostIpsCreatePoolMutationKey() {
  return ['ips', '/ips/create-pool', 'POST'] as const
}

export function getPostIpsCreatePoolMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.ips)['create-pool']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ips)['create-pool']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.ips)['create-pool']['post']>[0]
      options?: Parameters<(typeof client.ips)['create-pool']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIpsCreatePoolMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ips['create-pool'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIpsCreatePool<
  TError = Exclude<Awaited<ReturnType<(typeof client.ips)['create-pool']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ips)['create-pool']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.ips)['create-pool']['post']>[0]
            options?: Parameters<(typeof client.ips)['create-pool']['post']>[1]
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
    const mutationDefaults = getPostIpsCreatePoolMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostIpsDeletePoolMutationKey() {
  return ['ips', '/ips/delete-pool', 'POST'] as const
}

export function getPostIpsDeletePoolMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.ips)['delete-pool']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ips)['delete-pool']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.ips)['delete-pool']['post']>[0]
      options?: Parameters<(typeof client.ips)['delete-pool']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIpsDeletePoolMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ips['delete-pool'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIpsDeletePool<
  TError = Exclude<Awaited<ReturnType<(typeof client.ips)['delete-pool']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ips)['delete-pool']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.ips)['delete-pool']['post']>[0]
            options?: Parameters<(typeof client.ips)['delete-pool']['post']>[1]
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
    const mutationDefaults = getPostIpsDeletePoolMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostIpsCheckCustomDnsMutationKey() {
  return ['ips', '/ips/check-custom-dns', 'POST'] as const
}

export function getPostIpsCheckCustomDnsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ips)['check-custom-dns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ips)['check-custom-dns']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.ips)['check-custom-dns']['post']>[0]
      options?: Parameters<(typeof client.ips)['check-custom-dns']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIpsCheckCustomDnsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ips['check-custom-dns'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIpsCheckCustomDns<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ips)['check-custom-dns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ips)['check-custom-dns']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.ips)['check-custom-dns']['post']>[0]
            options?: Parameters<(typeof client.ips)['check-custom-dns']['post']>[1]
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
    const mutationDefaults = getPostIpsCheckCustomDnsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostIpsSetCustomDnsMutationKey() {
  return ['ips', '/ips/set-custom-dns', 'POST'] as const
}

export function getPostIpsSetCustomDnsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ips)['set-custom-dns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ips)['set-custom-dns']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.ips)['set-custom-dns']['post']>[0]
      options?: Parameters<(typeof client.ips)['set-custom-dns']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIpsSetCustomDnsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ips['set-custom-dns'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIpsSetCustomDns<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ips)['set-custom-dns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ips)['set-custom-dns']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.ips)['set-custom-dns']['post']>[0]
            options?: Parameters<(typeof client.ips)['set-custom-dns']['post']>[1]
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
    const mutationDefaults = getPostIpsSetCustomDnsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostInboundDomainsMutationKey() {
  return ['inbound', '/inbound/domains', 'POST'] as const
}

export function getPostInboundDomainsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.inbound.domains.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.inbound.domains.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.inbound.domains.post>[0]
      options?: Parameters<typeof client.inbound.domains.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInboundDomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inbound.domains.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInboundDomains<
  TError = Exclude<Awaited<ReturnType<typeof client.inbound.domains.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.inbound.domains.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.inbound.domains.post>[0]
            options?: Parameters<typeof client.inbound.domains.post>[1]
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
    const mutationDefaults = getPostInboundDomainsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostInboundAddDomainMutationKey() {
  return ['inbound', '/inbound/add-domain', 'POST'] as const
}

export function getPostInboundAddDomainMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inbound)['add-domain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.inbound)['add-domain']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.inbound)['add-domain']['post']>[0]
      options?: Parameters<(typeof client.inbound)['add-domain']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInboundAddDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inbound['add-domain'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInboundAddDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inbound)['add-domain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.inbound)['add-domain']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.inbound)['add-domain']['post']>[0]
            options?: Parameters<(typeof client.inbound)['add-domain']['post']>[1]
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
    const mutationDefaults = getPostInboundAddDomainMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostInboundCheckDomainMutationKey() {
  return ['inbound', '/inbound/check-domain', 'POST'] as const
}

export function getPostInboundCheckDomainMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inbound)['check-domain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.inbound)['check-domain']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.inbound)['check-domain']['post']>[0]
      options?: Parameters<(typeof client.inbound)['check-domain']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInboundCheckDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inbound['check-domain'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInboundCheckDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inbound)['check-domain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.inbound)['check-domain']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.inbound)['check-domain']['post']>[0]
            options?: Parameters<(typeof client.inbound)['check-domain']['post']>[1]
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
    const mutationDefaults = getPostInboundCheckDomainMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostInboundDeleteDomainMutationKey() {
  return ['inbound', '/inbound/delete-domain', 'POST'] as const
}

export function getPostInboundDeleteDomainMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inbound)['delete-domain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.inbound)['delete-domain']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.inbound)['delete-domain']['post']>[0]
      options?: Parameters<(typeof client.inbound)['delete-domain']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInboundDeleteDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inbound['delete-domain'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInboundDeleteDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inbound)['delete-domain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.inbound)['delete-domain']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.inbound)['delete-domain']['post']>[0]
            options?: Parameters<(typeof client.inbound)['delete-domain']['post']>[1]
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
    const mutationDefaults = getPostInboundDeleteDomainMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostInboundRoutesMutationKey() {
  return ['inbound', '/inbound/routes', 'POST'] as const
}

export function getPostInboundRoutesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.inbound.routes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.inbound.routes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.inbound.routes.post>[0]
      options?: Parameters<typeof client.inbound.routes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInboundRoutesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inbound.routes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInboundRoutes<
  TError = Exclude<Awaited<ReturnType<typeof client.inbound.routes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.inbound.routes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.inbound.routes.post>[0]
            options?: Parameters<typeof client.inbound.routes.post>[1]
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
    const mutationDefaults = getPostInboundRoutesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostInboundAddRouteMutationKey() {
  return ['inbound', '/inbound/add-route', 'POST'] as const
}

export function getPostInboundAddRouteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inbound)['add-route']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.inbound)['add-route']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.inbound)['add-route']['post']>[0]
      options?: Parameters<(typeof client.inbound)['add-route']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInboundAddRouteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inbound['add-route'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInboundAddRoute<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inbound)['add-route']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.inbound)['add-route']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.inbound)['add-route']['post']>[0]
            options?: Parameters<(typeof client.inbound)['add-route']['post']>[1]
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
    const mutationDefaults = getPostInboundAddRouteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostInboundUpdateRouteMutationKey() {
  return ['inbound', '/inbound/update-route', 'POST'] as const
}

export function getPostInboundUpdateRouteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inbound)['update-route']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.inbound)['update-route']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.inbound)['update-route']['post']>[0]
      options?: Parameters<(typeof client.inbound)['update-route']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInboundUpdateRouteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inbound['update-route'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInboundUpdateRoute<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inbound)['update-route']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.inbound)['update-route']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.inbound)['update-route']['post']>[0]
            options?: Parameters<(typeof client.inbound)['update-route']['post']>[1]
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
    const mutationDefaults = getPostInboundUpdateRouteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostInboundDeleteRouteMutationKey() {
  return ['inbound', '/inbound/delete-route', 'POST'] as const
}

export function getPostInboundDeleteRouteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inbound)['delete-route']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.inbound)['delete-route']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.inbound)['delete-route']['post']>[0]
      options?: Parameters<(typeof client.inbound)['delete-route']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInboundDeleteRouteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inbound['delete-route'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInboundDeleteRoute<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.inbound)['delete-route']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.inbound)['delete-route']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.inbound)['delete-route']['post']>[0]
            options?: Parameters<(typeof client.inbound)['delete-route']['post']>[1]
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
    const mutationDefaults = getPostInboundDeleteRouteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostInboundSendRawMutationKey() {
  return ['inbound', '/inbound/send-raw', 'POST'] as const
}

export function getPostInboundSendRawMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.inbound)['send-raw']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.inbound)['send-raw']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.inbound)['send-raw']['post']>[0]
      options?: Parameters<(typeof client.inbound)['send-raw']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInboundSendRawMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inbound['send-raw'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostInboundSendRaw<
  TError = Exclude<Awaited<ReturnType<(typeof client.inbound)['send-raw']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.inbound)['send-raw']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.inbound)['send-raw']['post']>[0]
            options?: Parameters<(typeof client.inbound)['send-raw']['post']>[1]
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
    const mutationDefaults = getPostInboundSendRawMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostMctemplatesInfoMutationKey() {
  return ['mctemplates', '/mctemplates/info', 'POST'] as const
}

export function getPostMctemplatesInfoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.mctemplates.info.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.mctemplates.info.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.mctemplates.info.post>[0]
      options?: Parameters<typeof client.mctemplates.info.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMctemplatesInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mctemplates.info.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMctemplatesInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.mctemplates.info.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.mctemplates.info.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.mctemplates.info.post>[0]
            options?: Parameters<typeof client.mctemplates.info.post>[1]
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
    const mutationDefaults = getPostMctemplatesInfoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostMctemplatesListMutationKey() {
  return ['mctemplates', '/mctemplates/list', 'POST'] as const
}

export function getPostMctemplatesListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.mctemplates.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.mctemplates.list.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.mctemplates.list.post>[0]
      options?: Parameters<typeof client.mctemplates.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMctemplatesListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mctemplates.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMctemplatesList<
  TError = Exclude<Awaited<ReturnType<typeof client.mctemplates.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.mctemplates.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.mctemplates.list.post>[0]
            options?: Parameters<typeof client.mctemplates.list.post>[1]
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
    const mutationDefaults = getPostMctemplatesListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostMctemplatesRenderMutationKey() {
  return ['mctemplates', '/mctemplates/render', 'POST'] as const
}

export function getPostMctemplatesRenderMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.mctemplates.render.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.mctemplates.render.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.mctemplates.render.post>[0]
      options?: Parameters<typeof client.mctemplates.render.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMctemplatesRenderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mctemplates.render.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMctemplatesRender<
  TError = Exclude<Awaited<ReturnType<typeof client.mctemplates.render.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.mctemplates.render.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.mctemplates.render.post>[0]
            options?: Parameters<typeof client.mctemplates.render.post>[1]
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
    const mutationDefaults = getPostMctemplatesRenderMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostMctemplatesTimeSeriesMutationKey() {
  return ['mctemplates', '/mctemplates/time-series', 'POST'] as const
}

export function getPostMctemplatesTimeSeriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.mctemplates)['time-series']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.mctemplates)['time-series']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.mctemplates)['time-series']['post']>[0]
      options?: Parameters<(typeof client.mctemplates)['time-series']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMctemplatesTimeSeriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mctemplates['time-series'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMctemplatesTimeSeries<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.mctemplates)['time-series']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.mctemplates)['time-series']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.mctemplates)['time-series']['post']>[0]
            options?: Parameters<(typeof client.mctemplates)['time-series']['post']>[1]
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
    const mutationDefaults = getPostMctemplatesTimeSeriesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostMessagesSendMutationKey() {
  return ['messages', '/messages/send', 'POST'] as const
}

export function getPostMessagesSendMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.messages.send.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.messages.send.post>[0]
      options?: Parameters<typeof client.messages.send.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagesSendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages.send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMessagesSend<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.send.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.messages.send.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.messages.send.post>[0]
            options?: Parameters<typeof client.messages.send.post>[1]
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
    const mutationDefaults = getPostMessagesSendMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostMessagesSendTemplateMutationKey() {
  return ['messages', '/messages/send-template', 'POST'] as const
}

export function getPostMessagesSendTemplateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.messages)['send-template']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.messages)['send-template']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.messages)['send-template']['post']>[0]
      options?: Parameters<(typeof client.messages)['send-template']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagesSendTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages['send-template'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMessagesSendTemplate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.messages)['send-template']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.messages)['send-template']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.messages)['send-template']['post']>[0]
            options?: Parameters<(typeof client.messages)['send-template']['post']>[1]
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
    const mutationDefaults = getPostMessagesSendTemplateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostMessagesSendMcTemplateMutationKey() {
  return ['messages', '/messages/send-mc-template', 'POST'] as const
}

export function getPostMessagesSendMcTemplateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.messages)['send-mc-template']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.messages)['send-mc-template']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.messages)['send-mc-template']['post']>[0]
      options?: Parameters<(typeof client.messages)['send-mc-template']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagesSendMcTemplateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages['send-mc-template'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMessagesSendMcTemplate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.messages)['send-mc-template']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.messages)['send-mc-template']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.messages)['send-mc-template']['post']>[0]
            options?: Parameters<(typeof client.messages)['send-mc-template']['post']>[1]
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
    const mutationDefaults = getPostMessagesSendMcTemplateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostMessagesSearchMutationKey() {
  return ['messages', '/messages/search', 'POST'] as const
}

export function getPostMessagesSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.messages.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.messages.search.post>[0]
      options?: Parameters<typeof client.messages.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagesSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMessagesSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.messages.search.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.messages.search.post>[0]
            options?: Parameters<typeof client.messages.search.post>[1]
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
    const mutationDefaults = getPostMessagesSearchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostMessagesSearchTimeSeriesMutationKey() {
  return ['messages', '/messages/search-time-series', 'POST'] as const
}

export function getPostMessagesSearchTimeSeriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.messages)['search-time-series']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.messages)['search-time-series']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.messages)['search-time-series']['post']>[0]
      options?: Parameters<(typeof client.messages)['search-time-series']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagesSearchTimeSeriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages['search-time-series'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMessagesSearchTimeSeries<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.messages)['search-time-series']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.messages)['search-time-series']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.messages)['search-time-series']['post']>[0]
            options?: Parameters<(typeof client.messages)['search-time-series']['post']>[1]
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
    const mutationDefaults = getPostMessagesSearchTimeSeriesMutationOptions<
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

export function getPostMessagesInfoMutationKey() {
  return ['messages', '/messages/info', 'POST'] as const
}

export function getPostMessagesInfoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.info.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.messages.info.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.messages.info.post>[0]
      options?: Parameters<typeof client.messages.info.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagesInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages.info.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMessagesInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.info.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.messages.info.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.messages.info.post>[0]
            options?: Parameters<typeof client.messages.info.post>[1]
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
    const mutationDefaults = getPostMessagesInfoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostMessagesContentMutationKey() {
  return ['messages', '/messages/content', 'POST'] as const
}

export function getPostMessagesContentMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.content.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.messages.content.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.messages.content.post>[0]
      options?: Parameters<typeof client.messages.content.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagesContentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages.content.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMessagesContent<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.content.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.messages.content.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.messages.content.post>[0]
            options?: Parameters<typeof client.messages.content.post>[1]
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
    const mutationDefaults = getPostMessagesContentMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostMessagesParseMutationKey() {
  return ['messages', '/messages/parse', 'POST'] as const
}

export function getPostMessagesParseMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.parse.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.messages.parse.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.messages.parse.post>[0]
      options?: Parameters<typeof client.messages.parse.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagesParseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages.parse.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMessagesParse<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.parse.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.messages.parse.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.messages.parse.post>[0]
            options?: Parameters<typeof client.messages.parse.post>[1]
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
    const mutationDefaults = getPostMessagesParseMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostMessagesSendRawMutationKey() {
  return ['messages', '/messages/send-raw', 'POST'] as const
}

export function getPostMessagesSendRawMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.messages)['send-raw']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.messages)['send-raw']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.messages)['send-raw']['post']>[0]
      options?: Parameters<(typeof client.messages)['send-raw']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagesSendRawMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages['send-raw'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMessagesSendRaw<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.messages)['send-raw']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.messages)['send-raw']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.messages)['send-raw']['post']>[0]
            options?: Parameters<(typeof client.messages)['send-raw']['post']>[1]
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
    const mutationDefaults = getPostMessagesSendRawMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostMessagesListScheduledMutationKey() {
  return ['messages', '/messages/list-scheduled', 'POST'] as const
}

export function getPostMessagesListScheduledMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.messages)['list-scheduled']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.messages)['list-scheduled']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.messages)['list-scheduled']['post']>[0]
      options?: Parameters<(typeof client.messages)['list-scheduled']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagesListScheduledMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages['list-scheduled'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMessagesListScheduled<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.messages)['list-scheduled']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.messages)['list-scheduled']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.messages)['list-scheduled']['post']>[0]
            options?: Parameters<(typeof client.messages)['list-scheduled']['post']>[1]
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
    const mutationDefaults = getPostMessagesListScheduledMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostMessagesCancelScheduledMutationKey() {
  return ['messages', '/messages/cancel-scheduled', 'POST'] as const
}

export function getPostMessagesCancelScheduledMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.messages)['cancel-scheduled']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.messages)['cancel-scheduled']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.messages)['cancel-scheduled']['post']>[0]
      options?: Parameters<(typeof client.messages)['cancel-scheduled']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagesCancelScheduledMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages['cancel-scheduled'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMessagesCancelScheduled<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.messages)['cancel-scheduled']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.messages)['cancel-scheduled']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.messages)['cancel-scheduled']['post']>[0]
            options?: Parameters<(typeof client.messages)['cancel-scheduled']['post']>[1]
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
    const mutationDefaults = getPostMessagesCancelScheduledMutationOptions<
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

export function getPostMessagesRescheduleMutationKey() {
  return ['messages', '/messages/reschedule', 'POST'] as const
}

export function getPostMessagesRescheduleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.reschedule.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.messages.reschedule.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.messages.reschedule.post>[0]
      options?: Parameters<typeof client.messages.reschedule.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagesRescheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages.reschedule.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMessagesReschedule<
  TError = Exclude<Awaited<ReturnType<typeof client.messages.reschedule.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.messages.reschedule.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.messages.reschedule.post>[0]
            options?: Parameters<typeof client.messages.reschedule.post>[1]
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
    const mutationDefaults = getPostMessagesRescheduleMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostMessagesSendSmsMutationKey() {
  return ['messages', '/messages/send-sms', 'POST'] as const
}

export function getPostMessagesSendSmsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.messages)['send-sms']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.messages)['send-sms']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.messages)['send-sms']['post']>[0]
      options?: Parameters<(typeof client.messages)['send-sms']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagesSendSmsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages['send-sms'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMessagesSendSms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.messages)['send-sms']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.messages)['send-sms']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.messages)['send-sms']['post']>[0]
            options?: Parameters<(typeof client.messages)['send-sms']['post']>[1]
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
    const mutationDefaults = getPostMessagesSendSmsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostMetadataListMutationKey() {
  return ['metadata', '/metadata/list', 'POST'] as const
}

export function getPostMetadataListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.metadata.list.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.metadata.list.post>[0]
      options?: Parameters<typeof client.metadata.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetadataListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.metadata.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMetadataList<
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.metadata.list.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.metadata.list.post>[0]
            options?: Parameters<typeof client.metadata.list.post>[1]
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
    const mutationDefaults = getPostMetadataListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostMetadataAddMutationKey() {
  return ['metadata', '/metadata/add', 'POST'] as const
}

export function getPostMetadataAddMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.metadata.add.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.metadata.add.post>[0]
      options?: Parameters<typeof client.metadata.add.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetadataAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.metadata.add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMetadataAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.metadata.add.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.metadata.add.post>[0]
            options?: Parameters<typeof client.metadata.add.post>[1]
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
    const mutationDefaults = getPostMetadataAddMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostMetadataUpdateMutationKey() {
  return ['metadata', '/metadata/update', 'POST'] as const
}

export function getPostMetadataUpdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.metadata.update.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.metadata.update.post>[0]
      options?: Parameters<typeof client.metadata.update.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetadataUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.metadata.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMetadataUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.metadata.update.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.metadata.update.post>[0]
            options?: Parameters<typeof client.metadata.update.post>[1]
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
    const mutationDefaults = getPostMetadataUpdateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostMetadataDeleteMutationKey() {
  return ['metadata', '/metadata/delete', 'POST'] as const
}

export function getPostMetadataDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.metadata.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.metadata.delete.post>[0]
      options?: Parameters<typeof client.metadata.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMetadataDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.metadata.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMetadataDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.metadata.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.metadata.delete.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.metadata.delete.post>[0]
            options?: Parameters<typeof client.metadata.delete.post>[1]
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
    const mutationDefaults = getPostMetadataDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRejectsAddMutationKey() {
  return ['rejects', '/rejects/add', 'POST'] as const
}

export function getPostRejectsAddMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.rejects.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.rejects.add.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.rejects.add.post>[0]
      options?: Parameters<typeof client.rejects.add.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRejectsAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rejects.add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRejectsAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.rejects.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.rejects.add.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.rejects.add.post>[0]
            options?: Parameters<typeof client.rejects.add.post>[1]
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
    const mutationDefaults = getPostRejectsAddMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRejectsAddSmsMutationKey() {
  return ['rejects', '/rejects/add-sms', 'POST'] as const
}

export function getPostRejectsAddSmsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.rejects)['add-sms']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.rejects)['add-sms']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.rejects)['add-sms']['post']>[0]
      options?: Parameters<(typeof client.rejects)['add-sms']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRejectsAddSmsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rejects['add-sms'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRejectsAddSms<
  TError = Exclude<Awaited<ReturnType<(typeof client.rejects)['add-sms']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.rejects)['add-sms']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.rejects)['add-sms']['post']>[0]
            options?: Parameters<(typeof client.rejects)['add-sms']['post']>[1]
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
    const mutationDefaults = getPostRejectsAddSmsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRejectsListMutationKey() {
  return ['rejects', '/rejects/list', 'POST'] as const
}

export function getPostRejectsListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.rejects.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.rejects.list.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.rejects.list.post>[0]
      options?: Parameters<typeof client.rejects.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRejectsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rejects.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRejectsList<
  TError = Exclude<Awaited<ReturnType<typeof client.rejects.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.rejects.list.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.rejects.list.post>[0]
            options?: Parameters<typeof client.rejects.list.post>[1]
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
    const mutationDefaults = getPostRejectsListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRejectsListSmsMutationKey() {
  return ['rejects', '/rejects/list-sms', 'POST'] as const
}

export function getPostRejectsListSmsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.rejects)['list-sms']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.rejects)['list-sms']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.rejects)['list-sms']['post']>[0]
      options?: Parameters<(typeof client.rejects)['list-sms']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRejectsListSmsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rejects['list-sms'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRejectsListSms<
  TError = Exclude<Awaited<ReturnType<(typeof client.rejects)['list-sms']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.rejects)['list-sms']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.rejects)['list-sms']['post']>[0]
            options?: Parameters<(typeof client.rejects)['list-sms']['post']>[1]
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
    const mutationDefaults = getPostRejectsListSmsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRejectsDeleteMutationKey() {
  return ['rejects', '/rejects/delete', 'POST'] as const
}

export function getPostRejectsDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.rejects.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.rejects.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.rejects.delete.post>[0]
      options?: Parameters<typeof client.rejects.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRejectsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rejects.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRejectsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.rejects.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.rejects.delete.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.rejects.delete.post>[0]
            options?: Parameters<typeof client.rejects.delete.post>[1]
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
    const mutationDefaults = getPostRejectsDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostRejectsDeleteSmsMutationKey() {
  return ['rejects', '/rejects/delete-sms', 'POST'] as const
}

export function getPostRejectsDeleteSmsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.rejects)['delete-sms']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.rejects)['delete-sms']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.rejects)['delete-sms']['post']>[0]
      options?: Parameters<(typeof client.rejects)['delete-sms']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRejectsDeleteSmsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rejects['delete-sms'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostRejectsDeleteSms<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.rejects)['delete-sms']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.rejects)['delete-sms']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.rejects)['delete-sms']['post']>[0]
            options?: Parameters<(typeof client.rejects)['delete-sms']['post']>[1]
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
    const mutationDefaults = getPostRejectsDeleteSmsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSendersListMutationKey() {
  return ['senders', '/senders/list', 'POST'] as const
}

export function getPostSendersListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.senders.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.senders.list.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.senders.list.post>[0]
      options?: Parameters<typeof client.senders.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendersListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.senders.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSendersList<
  TError = Exclude<Awaited<ReturnType<typeof client.senders.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.senders.list.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.senders.list.post>[0]
            options?: Parameters<typeof client.senders.list.post>[1]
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
    const mutationDefaults = getPostSendersListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSendersDomainsMutationKey() {
  return ['senders', '/senders/domains', 'POST'] as const
}

export function getPostSendersDomainsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.senders.domains.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.senders.domains.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.senders.domains.post>[0]
      options?: Parameters<typeof client.senders.domains.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendersDomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.senders.domains.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSendersDomains<
  TError = Exclude<Awaited<ReturnType<typeof client.senders.domains.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.senders.domains.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.senders.domains.post>[0]
            options?: Parameters<typeof client.senders.domains.post>[1]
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
    const mutationDefaults = getPostSendersDomainsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSendersAddDomainMutationKey() {
  return ['senders', '/senders/add-domain', 'POST'] as const
}

export function getPostSendersAddDomainMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.senders)['add-domain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.senders)['add-domain']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.senders)['add-domain']['post']>[0]
      options?: Parameters<(typeof client.senders)['add-domain']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendersAddDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.senders['add-domain'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSendersAddDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.senders)['add-domain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.senders)['add-domain']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.senders)['add-domain']['post']>[0]
            options?: Parameters<(typeof client.senders)['add-domain']['post']>[1]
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
    const mutationDefaults = getPostSendersAddDomainMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSendersCheckDomainMutationKey() {
  return ['senders', '/senders/check-domain', 'POST'] as const
}

export function getPostSendersCheckDomainMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.senders)['check-domain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.senders)['check-domain']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.senders)['check-domain']['post']>[0]
      options?: Parameters<(typeof client.senders)['check-domain']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendersCheckDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.senders['check-domain'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSendersCheckDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.senders)['check-domain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.senders)['check-domain']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.senders)['check-domain']['post']>[0]
            options?: Parameters<(typeof client.senders)['check-domain']['post']>[1]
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
    const mutationDefaults = getPostSendersCheckDomainMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSendersVerifyDomainMutationKey() {
  return ['senders', '/senders/verify-domain', 'POST'] as const
}

export function getPostSendersVerifyDomainMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.senders)['verify-domain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.senders)['verify-domain']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.senders)['verify-domain']['post']>[0]
      options?: Parameters<(typeof client.senders)['verify-domain']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendersVerifyDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.senders['verify-domain'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSendersVerifyDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.senders)['verify-domain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.senders)['verify-domain']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.senders)['verify-domain']['post']>[0]
            options?: Parameters<(typeof client.senders)['verify-domain']['post']>[1]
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
    const mutationDefaults = getPostSendersVerifyDomainMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSendersInfoMutationKey() {
  return ['senders', '/senders/info', 'POST'] as const
}

export function getPostSendersInfoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.senders.info.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.senders.info.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.senders.info.post>[0]
      options?: Parameters<typeof client.senders.info.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendersInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.senders.info.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSendersInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.senders.info.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.senders.info.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.senders.info.post>[0]
            options?: Parameters<typeof client.senders.info.post>[1]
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
    const mutationDefaults = getPostSendersInfoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSendersTimeSeriesMutationKey() {
  return ['senders', '/senders/time-series', 'POST'] as const
}

export function getPostSendersTimeSeriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.senders)['time-series']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.senders)['time-series']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.senders)['time-series']['post']>[0]
      options?: Parameters<(typeof client.senders)['time-series']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendersTimeSeriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.senders['time-series'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSendersTimeSeries<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.senders)['time-series']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.senders)['time-series']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.senders)['time-series']['post']>[0]
            options?: Parameters<(typeof client.senders)['time-series']['post']>[1]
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
    const mutationDefaults = getPostSendersTimeSeriesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSendersDeleteDomainMutationKey() {
  return ['senders', '/senders/delete-domain', 'POST'] as const
}

export function getPostSendersDeleteDomainMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.senders)['delete-domain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.senders)['delete-domain']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.senders)['delete-domain']['post']>[0]
      options?: Parameters<(typeof client.senders)['delete-domain']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSendersDeleteDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.senders['delete-domain'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSendersDeleteDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.senders)['delete-domain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.senders)['delete-domain']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.senders)['delete-domain']['post']>[0]
            options?: Parameters<(typeof client.senders)['delete-domain']['post']>[1]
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
    const mutationDefaults = getPostSendersDeleteDomainMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSubaccountsListMutationKey() {
  return ['subaccounts', '/subaccounts/list', 'POST'] as const
}

export function getPostSubaccountsListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.subaccounts.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.subaccounts.list.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.subaccounts.list.post>[0]
      options?: Parameters<typeof client.subaccounts.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubaccountsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subaccounts.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSubaccountsList<
  TError = Exclude<Awaited<ReturnType<typeof client.subaccounts.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.subaccounts.list.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.subaccounts.list.post>[0]
            options?: Parameters<typeof client.subaccounts.list.post>[1]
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
    const mutationDefaults = getPostSubaccountsListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSubaccountsAddMutationKey() {
  return ['subaccounts', '/subaccounts/add', 'POST'] as const
}

export function getPostSubaccountsAddMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.subaccounts.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.subaccounts.add.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.subaccounts.add.post>[0]
      options?: Parameters<typeof client.subaccounts.add.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubaccountsAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subaccounts.add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSubaccountsAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.subaccounts.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.subaccounts.add.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.subaccounts.add.post>[0]
            options?: Parameters<typeof client.subaccounts.add.post>[1]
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
    const mutationDefaults = getPostSubaccountsAddMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSubaccountsInfoMutationKey() {
  return ['subaccounts', '/subaccounts/info', 'POST'] as const
}

export function getPostSubaccountsInfoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.subaccounts.info.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.subaccounts.info.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.subaccounts.info.post>[0]
      options?: Parameters<typeof client.subaccounts.info.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubaccountsInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subaccounts.info.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSubaccountsInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.subaccounts.info.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.subaccounts.info.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.subaccounts.info.post>[0]
            options?: Parameters<typeof client.subaccounts.info.post>[1]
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
    const mutationDefaults = getPostSubaccountsInfoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSubaccountsUpdateMutationKey() {
  return ['subaccounts', '/subaccounts/update', 'POST'] as const
}

export function getPostSubaccountsUpdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.subaccounts.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.subaccounts.update.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.subaccounts.update.post>[0]
      options?: Parameters<typeof client.subaccounts.update.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubaccountsUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subaccounts.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSubaccountsUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.subaccounts.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.subaccounts.update.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.subaccounts.update.post>[0]
            options?: Parameters<typeof client.subaccounts.update.post>[1]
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
    const mutationDefaults = getPostSubaccountsUpdateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSubaccountsDeleteMutationKey() {
  return ['subaccounts', '/subaccounts/delete', 'POST'] as const
}

export function getPostSubaccountsDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.subaccounts.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.subaccounts.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.subaccounts.delete.post>[0]
      options?: Parameters<typeof client.subaccounts.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubaccountsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subaccounts.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSubaccountsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.subaccounts.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.subaccounts.delete.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.subaccounts.delete.post>[0]
            options?: Parameters<typeof client.subaccounts.delete.post>[1]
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
    const mutationDefaults = getPostSubaccountsDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSubaccountsPauseMutationKey() {
  return ['subaccounts', '/subaccounts/pause', 'POST'] as const
}

export function getPostSubaccountsPauseMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.subaccounts.pause.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.subaccounts.pause.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.subaccounts.pause.post>[0]
      options?: Parameters<typeof client.subaccounts.pause.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubaccountsPauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subaccounts.pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSubaccountsPause<
  TError = Exclude<Awaited<ReturnType<typeof client.subaccounts.pause.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.subaccounts.pause.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.subaccounts.pause.post>[0]
            options?: Parameters<typeof client.subaccounts.pause.post>[1]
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
    const mutationDefaults = getPostSubaccountsPauseMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSubaccountsResumeMutationKey() {
  return ['subaccounts', '/subaccounts/resume', 'POST'] as const
}

export function getPostSubaccountsResumeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.subaccounts.resume.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.subaccounts.resume.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.subaccounts.resume.post>[0]
      options?: Parameters<typeof client.subaccounts.resume.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSubaccountsResumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.subaccounts.resume.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSubaccountsResume<
  TError = Exclude<Awaited<ReturnType<typeof client.subaccounts.resume.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.subaccounts.resume.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.subaccounts.resume.post>[0]
            options?: Parameters<typeof client.subaccounts.resume.post>[1]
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
    const mutationDefaults = getPostSubaccountsResumeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTagsListMutationKey() {
  return ['tags', '/tags/list', 'POST'] as const
}

export function getPostTagsListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tags.list.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tags.list.post>[0]
      options?: Parameters<typeof client.tags.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTagsList<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tags.list.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tags.list.post>[0]
            options?: Parameters<typeof client.tags.list.post>[1]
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
    const mutationDefaults = getPostTagsListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTagsDeleteMutationKey() {
  return ['tags', '/tags/delete', 'POST'] as const
}

export function getPostTagsDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tags.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tags.delete.post>[0]
      options?: Parameters<typeof client.tags.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTagsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tags.delete.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tags.delete.post>[0]
            options?: Parameters<typeof client.tags.delete.post>[1]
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
    const mutationDefaults = getPostTagsDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTagsInfoMutationKey() {
  return ['tags', '/tags/info', 'POST'] as const
}

export function getPostTagsInfoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.info.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tags.info.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tags.info.post>[0]
      options?: Parameters<typeof client.tags.info.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags.info.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTagsInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.tags.info.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tags.info.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tags.info.post>[0]
            options?: Parameters<typeof client.tags.info.post>[1]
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
    const mutationDefaults = getPostTagsInfoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTagsTimeSeriesMutationKey() {
  return ['tags', '/tags/time-series', 'POST'] as const
}

export function getPostTagsTimeSeriesMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.tags)['time-series']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tags)['time-series']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.tags)['time-series']['post']>[0]
      options?: Parameters<(typeof client.tags)['time-series']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsTimeSeriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags['time-series'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTagsTimeSeries<
  TError = Exclude<Awaited<ReturnType<(typeof client.tags)['time-series']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tags)['time-series']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.tags)['time-series']['post']>[0]
            options?: Parameters<(typeof client.tags)['time-series']['post']>[1]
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
    const mutationDefaults = getPostTagsTimeSeriesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTagsAllTimeSeriesMutationKey() {
  return ['tags', '/tags/all-time-series', 'POST'] as const
}

export function getPostTagsAllTimeSeriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tags)['all-time-series']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.tags)['all-time-series']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.tags)['all-time-series']['post']>[0]
      options?: Parameters<(typeof client.tags)['all-time-series']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsAllTimeSeriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags['all-time-series'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTagsAllTimeSeries<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tags)['all-time-series']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.tags)['all-time-series']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.tags)['all-time-series']['post']>[0]
            options?: Parameters<(typeof client.tags)['all-time-series']['post']>[1]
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
    const mutationDefaults = getPostTagsAllTimeSeriesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTemplatesAddMutationKey() {
  return ['templates', '/templates/add', 'POST'] as const
}

export function getPostTemplatesAddMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.templates.add.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.templates.add.post>[0]
      options?: Parameters<typeof client.templates.add.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates.add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTemplatesAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.templates.add.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.templates.add.post>[0]
            options?: Parameters<typeof client.templates.add.post>[1]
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
    const mutationDefaults = getPostTemplatesAddMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTemplatesInfoMutationKey() {
  return ['templates', '/templates/info', 'POST'] as const
}

export function getPostTemplatesInfoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.info.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.templates.info.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.templates.info.post>[0]
      options?: Parameters<typeof client.templates.info.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates.info.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTemplatesInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.info.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.templates.info.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.templates.info.post>[0]
            options?: Parameters<typeof client.templates.info.post>[1]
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
    const mutationDefaults = getPostTemplatesInfoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTemplatesUpdateMutationKey() {
  return ['templates', '/templates/update', 'POST'] as const
}

export function getPostTemplatesUpdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.templates.update.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.templates.update.post>[0]
      options?: Parameters<typeof client.templates.update.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTemplatesUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.templates.update.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.templates.update.post>[0]
            options?: Parameters<typeof client.templates.update.post>[1]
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
    const mutationDefaults = getPostTemplatesUpdateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTemplatesPublishMutationKey() {
  return ['templates', '/templates/publish', 'POST'] as const
}

export function getPostTemplatesPublishMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.publish.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.templates.publish.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.templates.publish.post>[0]
      options?: Parameters<typeof client.templates.publish.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesPublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates.publish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTemplatesPublish<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.publish.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.templates.publish.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.templates.publish.post>[0]
            options?: Parameters<typeof client.templates.publish.post>[1]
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
    const mutationDefaults = getPostTemplatesPublishMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTemplatesDeleteMutationKey() {
  return ['templates', '/templates/delete', 'POST'] as const
}

export function getPostTemplatesDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.templates.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.templates.delete.post>[0]
      options?: Parameters<typeof client.templates.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTemplatesDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.templates.delete.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.templates.delete.post>[0]
            options?: Parameters<typeof client.templates.delete.post>[1]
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
    const mutationDefaults = getPostTemplatesDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTemplatesListMutationKey() {
  return ['templates', '/templates/list', 'POST'] as const
}

export function getPostTemplatesListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.templates.list.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.templates.list.post>[0]
      options?: Parameters<typeof client.templates.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTemplatesList<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.templates.list.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.templates.list.post>[0]
            options?: Parameters<typeof client.templates.list.post>[1]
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
    const mutationDefaults = getPostTemplatesListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTemplatesTimeSeriesMutationKey() {
  return ['templates', '/templates/time-series', 'POST'] as const
}

export function getPostTemplatesTimeSeriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.templates)['time-series']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.templates)['time-series']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.templates)['time-series']['post']>[0]
      options?: Parameters<(typeof client.templates)['time-series']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesTimeSeriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates['time-series'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTemplatesTimeSeries<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.templates)['time-series']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.templates)['time-series']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.templates)['time-series']['post']>[0]
            options?: Parameters<(typeof client.templates)['time-series']['post']>[1]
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
    const mutationDefaults = getPostTemplatesTimeSeriesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTemplatesRenderMutationKey() {
  return ['templates', '/templates/render', 'POST'] as const
}

export function getPostTemplatesRenderMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.render.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.templates.render.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.templates.render.post>[0]
      options?: Parameters<typeof client.templates.render.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTemplatesRenderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.templates.render.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTemplatesRender<
  TError = Exclude<Awaited<ReturnType<typeof client.templates.render.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.templates.render.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.templates.render.post>[0]
            options?: Parameters<typeof client.templates.render.post>[1]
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
    const mutationDefaults = getPostTemplatesRenderMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUrlsTrackingDomainsMutationKey() {
  return ['urls', '/urls/tracking-domains', 'POST'] as const
}

export function getPostUrlsTrackingDomainsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.urls)['tracking-domains']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.urls)['tracking-domains']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.urls)['tracking-domains']['post']>[0]
      options?: Parameters<(typeof client.urls)['tracking-domains']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUrlsTrackingDomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.urls['tracking-domains'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUrlsTrackingDomains<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.urls)['tracking-domains']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.urls)['tracking-domains']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.urls)['tracking-domains']['post']>[0]
            options?: Parameters<(typeof client.urls)['tracking-domains']['post']>[1]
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
    const mutationDefaults = getPostUrlsTrackingDomainsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUrlsAddTrackingDomainMutationKey() {
  return ['urls', '/urls/add-tracking-domain', 'POST'] as const
}

export function getPostUrlsAddTrackingDomainMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.urls)['add-tracking-domain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.urls)['add-tracking-domain']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.urls)['add-tracking-domain']['post']>[0]
      options?: Parameters<(typeof client.urls)['add-tracking-domain']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUrlsAddTrackingDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.urls['add-tracking-domain'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUrlsAddTrackingDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.urls)['add-tracking-domain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.urls)['add-tracking-domain']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.urls)['add-tracking-domain']['post']>[0]
            options?: Parameters<(typeof client.urls)['add-tracking-domain']['post']>[1]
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
    const mutationDefaults = getPostUrlsAddTrackingDomainMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUrlsCheckTrackingDomainMutationKey() {
  return ['urls', '/urls/check-tracking-domain', 'POST'] as const
}

export function getPostUrlsCheckTrackingDomainMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.urls)['check-tracking-domain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.urls)['check-tracking-domain']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.urls)['check-tracking-domain']['post']>[0]
      options?: Parameters<(typeof client.urls)['check-tracking-domain']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUrlsCheckTrackingDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.urls['check-tracking-domain'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUrlsCheckTrackingDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.urls)['check-tracking-domain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.urls)['check-tracking-domain']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.urls)['check-tracking-domain']['post']>[0]
            options?: Parameters<(typeof client.urls)['check-tracking-domain']['post']>[1]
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
    const mutationDefaults = getPostUrlsCheckTrackingDomainMutationOptions<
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

export function getPostUrlsDeleteTrackingDomainMutationKey() {
  return ['urls', '/urls/delete-tracking-domain', 'POST'] as const
}

export function getPostUrlsDeleteTrackingDomainMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.urls)['delete-tracking-domain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.urls)['delete-tracking-domain']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.urls)['delete-tracking-domain']['post']>[0]
      options?: Parameters<(typeof client.urls)['delete-tracking-domain']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUrlsDeleteTrackingDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.urls['delete-tracking-domain'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUrlsDeleteTrackingDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.urls)['delete-tracking-domain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.urls)['delete-tracking-domain']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.urls)['delete-tracking-domain']['post']>[0]
            options?: Parameters<(typeof client.urls)['delete-tracking-domain']['post']>[1]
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
    const mutationDefaults = getPostUrlsDeleteTrackingDomainMutationOptions<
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

export function getPostUsersInfoMutationKey() {
  return ['users', '/users/info', 'POST'] as const
}

export function getPostUsersInfoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.info.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.info.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.info.post>[0]
      options?: Parameters<typeof client.users.info.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.info.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.users.info.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.info.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.info.post>[0]
            options?: Parameters<typeof client.users.info.post>[1]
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
    const mutationDefaults = getPostUsersInfoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsersPingMutationKey() {
  return ['users', '/users/ping', 'POST'] as const
}

export function getPostUsersPingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.ping.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.ping.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.ping.post>[0]
      options?: Parameters<typeof client.users.ping.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersPingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.ping.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersPing<
  TError = Exclude<Awaited<ReturnType<typeof client.users.ping.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.ping.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.ping.post>[0]
            options?: Parameters<typeof client.users.ping.post>[1]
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
    const mutationDefaults = getPostUsersPingMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsersPing2MutationKey() {
  return ['users', '/users/ping2', 'POST'] as const
}

export function getPostUsersPing2MutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.ping2.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.ping2.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.ping2.post>[0]
      options?: Parameters<typeof client.users.ping2.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersPing2MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.ping2.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersPing2<
  TError = Exclude<Awaited<ReturnType<typeof client.users.ping2.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.ping2.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.ping2.post>[0]
            options?: Parameters<typeof client.users.ping2.post>[1]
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
    const mutationDefaults = getPostUsersPing2MutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostUsersSendersMutationKey() {
  return ['users', '/users/senders', 'POST'] as const
}

export function getPostUsersSendersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.users.senders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.users.senders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.users.senders.post>[0]
      options?: Parameters<typeof client.users.senders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsersSendersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.users.senders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostUsersSenders<
  TError = Exclude<Awaited<ReturnType<typeof client.users.senders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.users.senders.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.users.senders.post>[0]
            options?: Parameters<typeof client.users.senders.post>[1]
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
    const mutationDefaults = getPostUsersSendersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostWebhooksListMutationKey() {
  return ['webhooks', '/webhooks/list', 'POST'] as const
}

export function getPostWebhooksListMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.list.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.webhooks.list.post>[0]
      options?: Parameters<typeof client.webhooks.list.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.list.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWebhooksList<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.list.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.webhooks.list.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.webhooks.list.post>[0]
            options?: Parameters<typeof client.webhooks.list.post>[1]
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
    const mutationDefaults = getPostWebhooksListMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostWebhooksAddMutationKey() {
  return ['webhooks', '/webhooks/add', 'POST'] as const
}

export function getPostWebhooksAddMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.add.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.webhooks.add.post>[0]
      options?: Parameters<typeof client.webhooks.add.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksAddMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.add.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWebhooksAdd<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.add.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.webhooks.add.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.webhooks.add.post>[0]
            options?: Parameters<typeof client.webhooks.add.post>[1]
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
    const mutationDefaults = getPostWebhooksAddMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostWebhooksInfoMutationKey() {
  return ['webhooks', '/webhooks/info', 'POST'] as const
}

export function getPostWebhooksInfoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.info.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.info.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.webhooks.info.post>[0]
      options?: Parameters<typeof client.webhooks.info.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.info.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWebhooksInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.info.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.webhooks.info.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.webhooks.info.post>[0]
            options?: Parameters<typeof client.webhooks.info.post>[1]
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
    const mutationDefaults = getPostWebhooksInfoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostWebhooksUpdateMutationKey() {
  return ['webhooks', '/webhooks/update', 'POST'] as const
}

export function getPostWebhooksUpdateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.update.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.webhooks.update.post>[0]
      options?: Parameters<typeof client.webhooks.update.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWebhooksUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.update.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.webhooks.update.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.webhooks.update.post>[0]
            options?: Parameters<typeof client.webhooks.update.post>[1]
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
    const mutationDefaults = getPostWebhooksUpdateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostWebhooksDeleteMutationKey() {
  return ['webhooks', '/webhooks/delete', 'POST'] as const
}

export function getPostWebhooksDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.webhooks.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.webhooks.delete.post>[0]
      options?: Parameters<typeof client.webhooks.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWebhooksDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.webhooks.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostWebhooksDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.webhooks.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.webhooks.delete.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.webhooks.delete.post>[0]
            options?: Parameters<typeof client.webhooks.delete.post>[1]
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
    const mutationDefaults = getPostWebhooksDeleteMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
