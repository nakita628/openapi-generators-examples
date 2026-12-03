import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCampagneKey() {
  return ['campagne'] as const
}

export function getComptageKey() {
  return ['comptage'] as const
}

export function getCreditKey() {
  return ['credit'] as const
}

export function getDellistenoireKey() {
  return ['dellistenoire'] as const
}

export function getGetlistenoireKey() {
  return ['getlistenoire'] as const
}

export function getHlrKey() {
  return ['hlr'] as const
}

export function getRepertoireKey() {
  return ['repertoire'] as const
}

export function getSetlistenoireKey() {
  return ['setlistenoire'] as const
}

export function getShortlinkKey() {
  return ['shortlink'] as const
}

export function getSmsKey() {
  return ['sms'] as const
}

export function getSmsmultiKey() {
  return ['smsmulti'] as const
}

export function getSubaccountKey() {
  return ['subaccount'] as const
}

export function getGetCampagneKey(options: Parameters<typeof client.campagne.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['campagne', '/campagne', keyArgs] as const
}

export function useGetCampagne<
  TError = Exclude<Awaited<ReturnType<typeof client.campagne.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.campagne.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.campagne.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCampagneKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.campagne.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.campagne.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCampagne<
  TError = Exclude<Awaited<ReturnType<typeof client.campagne.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.campagne.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.campagne.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCampagneKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.campagne.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.campagne.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostComptageKey() {
  return ['comptage', '/comptage', 'POST'] as const
}

export function usePostComptage<
  TError = Exclude<Awaited<ReturnType<typeof client.comptage.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.comptage.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.comptage.post>[0]
      options?: Parameters<typeof client.comptage.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostComptageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.comptage.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.comptage.post>[0]
        options?: Parameters<typeof client.comptage.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.comptage.post>[0]
            options?: Parameters<typeof client.comptage.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.comptage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCreditKey(options: Parameters<typeof client.credit.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['credit', '/credit', keyArgs] as const
}

export function useGetCredit<
  TError = Exclude<Awaited<ReturnType<typeof client.credit.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.credit.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.credit.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCreditKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.credit.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.credit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCredit<
  TError = Exclude<Awaited<ReturnType<typeof client.credit.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.credit.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.credit.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCreditKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.credit.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.credit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDellistenoireKey() {
  return ['dellistenoire', '/dellistenoire', 'POST'] as const
}

export function usePostDellistenoire<
  TError = Exclude<Awaited<ReturnType<typeof client.dellistenoire.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.dellistenoire.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.dellistenoire.post>[0]
      options: Parameters<typeof client.dellistenoire.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDellistenoireKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.dellistenoire.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.dellistenoire.post>[0]
        options: Parameters<typeof client.dellistenoire.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.dellistenoire.post>[0]
            options: Parameters<typeof client.dellistenoire.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.dellistenoire.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGetlistenoireKey() {
  return ['getlistenoire', '/getlistenoire', 'POST'] as const
}

export function usePostGetlistenoire<
  TError = Exclude<Awaited<ReturnType<typeof client.getlistenoire.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.getlistenoire.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.getlistenoire.post>[0]
      options: Parameters<typeof client.getlistenoire.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGetlistenoireKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.getlistenoire.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.getlistenoire.post>[0]
        options: Parameters<typeof client.getlistenoire.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.getlistenoire.post>[0]
            options: Parameters<typeof client.getlistenoire.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.getlistenoire.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostHlrKey() {
  return ['hlr', '/hlr', 'POST'] as const
}

export function usePostHlr<
  TError = Exclude<Awaited<ReturnType<typeof client.hlr.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.hlr.post>>, { error: null }>['data'],
    TError,
    Key,
    { body: Parameters<typeof client.hlr.post>[0]; options?: Parameters<typeof client.hlr.post>[1] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostHlrKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.hlr.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.hlr.post>[0]
        options?: Parameters<typeof client.hlr.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.hlr.post>[0]
            options?: Parameters<typeof client.hlr.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.hlr.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutRepertoireKey() {
  return ['repertoire', '/repertoire', 'PUT'] as const
}

export function usePutRepertoire<
  TError = Exclude<Awaited<ReturnType<typeof client.repertoire.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.repertoire.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.repertoire.put>[0]
      options?: Parameters<typeof client.repertoire.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutRepertoireKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.repertoire.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.repertoire.put>[0]
        options?: Parameters<typeof client.repertoire.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.repertoire.put>[0]
            options?: Parameters<typeof client.repertoire.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.repertoire.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRepertoireKey() {
  return ['repertoire', '/repertoire', 'POST'] as const
}

export function usePostRepertoire<
  TError = Exclude<Awaited<ReturnType<typeof client.repertoire.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.repertoire.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.repertoire.post>[0]
      options?: Parameters<typeof client.repertoire.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRepertoireKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.repertoire.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.repertoire.post>[0]
        options?: Parameters<typeof client.repertoire.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.repertoire.post>[0]
            options?: Parameters<typeof client.repertoire.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.repertoire.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSetlistenoireKey() {
  return ['setlistenoire', '/setlistenoire', 'POST'] as const
}

export function usePostSetlistenoire<
  TError = Exclude<Awaited<ReturnType<typeof client.setlistenoire.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.setlistenoire.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.setlistenoire.post>[0]
      options: Parameters<typeof client.setlistenoire.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSetlistenoireKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.setlistenoire.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.setlistenoire.post>[0]
        options: Parameters<typeof client.setlistenoire.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.setlistenoire.post>[0]
            options: Parameters<typeof client.setlistenoire.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.setlistenoire.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostShortlinkKey() {
  return ['shortlink', '/shortlink', 'POST'] as const
}

export function usePostShortlink<
  TError = Exclude<Awaited<ReturnType<typeof client.shortlink.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.shortlink.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.shortlink.post>[0]
      options?: Parameters<typeof client.shortlink.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostShortlinkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.shortlink.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.shortlink.post>[0]
        options?: Parameters<typeof client.shortlink.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.shortlink.post>[0]
            options?: Parameters<typeof client.shortlink.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.shortlink.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSmsKey() {
  return ['sms', '/sms', 'POST'] as const
}

export function usePostSms<
  TError = Exclude<Awaited<ReturnType<typeof client.sms.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sms.post>>, { error: null }>['data'],
    TError,
    Key,
    { body: Parameters<typeof client.sms.post>[0]; options?: Parameters<typeof client.sms.post>[1] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSmsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sms.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sms.post>[0]
        options?: Parameters<typeof client.sms.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sms.post>[0]
            options?: Parameters<typeof client.sms.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sms.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSmsmultiKey() {
  return ['smsmulti', '/smsmulti', 'POST'] as const
}

export function usePostSmsmulti<
  TError = Exclude<Awaited<ReturnType<typeof client.smsmulti.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.smsmulti.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.smsmulti.post>[0]
      options?: Parameters<typeof client.smsmulti.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSmsmultiKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.smsmulti.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.smsmulti.post>[0]
        options?: Parameters<typeof client.smsmulti.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.smsmulti.post>[0]
            options?: Parameters<typeof client.smsmulti.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.smsmulti.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSubaccountKey() {
  return ['subaccount', '/subaccount', 'PUT'] as const
}

export function usePutSubaccount<
  TError = Exclude<Awaited<ReturnType<typeof client.subaccount.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.subaccount.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.subaccount.put>[0]
      options?: Parameters<typeof client.subaccount.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSubaccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.subaccount.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.subaccount.put>[0]
        options?: Parameters<typeof client.subaccount.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.subaccount.put>[0]
            options?: Parameters<typeof client.subaccount.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.subaccount.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSubaccountKey() {
  return ['subaccount', '/subaccount', 'POST'] as const
}

export function usePostSubaccount<
  TError = Exclude<Awaited<ReturnType<typeof client.subaccount.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.subaccount.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.subaccount.post>[0]
      options?: Parameters<typeof client.subaccount.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSubaccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.subaccount.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.subaccount.post>[0]
        options?: Parameters<typeof client.subaccount.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.subaccount.post>[0]
            options?: Parameters<typeof client.subaccount.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.subaccount.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
