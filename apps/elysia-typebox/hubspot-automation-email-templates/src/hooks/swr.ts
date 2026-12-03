import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAutomationKey() {
  return ['automation'] as const
}

export function getGetAutomationEmailTemplates202609Key(
  options?: Parameters<(typeof client.automation)['email-templates']['2026-09']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['automation', '/automation/email-templates/2026-09', keyArgs] as const
}

export function useGetAutomationEmailTemplates202609<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.automation)['email-templates']['2026-09']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.automation)['email-templates']['2026-09']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.automation)['email-templates']['2026-09']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationEmailTemplates202609Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.automation)['email-templates']['2026-09']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.automation['email-templates']['2026-09'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAutomationEmailTemplates202609<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.automation)['email-templates']['2026-09']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.automation)['email-templates']['2026-09']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.automation)['email-templates']['2026-09']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationEmailTemplates202609Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.automation)['email-templates']['2026-09']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.automation['email-templates']['2026-09'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAutomationEmailTemplates202609Key() {
  return ['automation', '/automation/email-templates/2026-09', 'POST'] as const
}

export function usePostAutomationEmailTemplates202609<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.automation)['email-templates']['2026-09']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.automation)['email-templates']['2026-09']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.automation)['email-templates']['2026-09']['post']>[0]
      options?: Parameters<(typeof client.automation)['email-templates']['2026-09']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAutomationEmailTemplates202609Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.automation)['email-templates']['2026-09']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.automation)['email-templates']['2026-09']['post']>[0]
        options?: Parameters<(typeof client.automation)['email-templates']['2026-09']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.automation)['email-templates']['2026-09']['post']>[0]
            options?: Parameters<
              (typeof client.automation)['email-templates']['2026-09']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.automation['email-templates']['2026-09'].post(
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

export function getGetAutomationEmailTemplates202609FoldersKey(
  options?: Parameters<
    (typeof client.automation)['email-templates']['2026-09']['folders']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['automation', '/automation/email-templates/2026-09/folders', keyArgs] as const
}

export function useGetAutomationEmailTemplates202609Folders<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.automation)['email-templates']['2026-09']['folders']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.automation)['email-templates']['2026-09']['folders']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.automation)['email-templates']['2026-09']['folders']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationEmailTemplates202609FoldersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.automation)['email-templates']['2026-09']['folders']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.automation['email-templates']['2026-09'].folders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAutomationEmailTemplates202609Folders<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.automation)['email-templates']['2026-09']['folders']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.automation)['email-templates']['2026-09']['folders']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.automation)['email-templates']['2026-09']['folders']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationEmailTemplates202609FoldersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.automation)['email-templates']['2026-09']['folders']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.automation['email-templates']['2026-09'].folders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAutomationEmailTemplates202609TemplateIdKey(
  params: Parameters<(typeof client.automation)['email-templates']['2026-09']>[0],
) {
  return ['automation', '/automation/email-templates/2026-09/{templateId}', params] as const
}

export function useGetAutomationEmailTemplates202609TemplateId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.automation)['email-templates']['2026-09']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation)['email-templates']['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.automation)['email-templates']['2026-09']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.automation)['email-templates']['2026-09']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationEmailTemplates202609TemplateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.automation)['email-templates']['2026-09']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automation['email-templates']
          ['2026-09'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAutomationEmailTemplates202609TemplateId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.automation)['email-templates']['2026-09']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation)['email-templates']['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.automation)['email-templates']['2026-09']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.automation)['email-templates']['2026-09']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAutomationEmailTemplates202609TemplateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.automation)['email-templates']['2026-09']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.automation['email-templates']
          ['2026-09'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchAutomationEmailTemplates202609TemplateIdKey() {
  return ['automation', '/automation/email-templates/2026-09/{templateId}', 'PATCH'] as const
}

export function usePatchAutomationEmailTemplates202609TemplateId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.automation)['email-templates']['2026-09']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.automation)['email-templates']['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.automation)['email-templates']['2026-09']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.automation)['email-templates']['2026-09']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.automation)['email-templates']['2026-09']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAutomationEmailTemplates202609TemplateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.automation)['email-templates']['2026-09']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.automation)['email-templates']['2026-09']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.automation)['email-templates']['2026-09']>['patch']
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
              ReturnType<(typeof client.automation)['email-templates']['2026-09']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.automation)['email-templates']['2026-09']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.automation['email-templates']
          ['2026-09'](params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
