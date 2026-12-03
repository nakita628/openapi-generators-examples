import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getSettingsV1RecordingRulesServiceKey() {
  return ['settings.v1.RecordingRulesService'] as const
}

export function getPostSettingsV1RecordingRulesServiceDeleteRecordingRuleKey() {
  return [
    'settings.v1.RecordingRulesService',
    '/settings.v1.RecordingRulesService/DeleteRecordingRule',
    'POST',
  ] as const
}

export function usePostSettingsV1RecordingRulesServiceDeleteRecordingRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['settings.v1.RecordingRulesService']['DeleteRecordingRule']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['settings.v1.RecordingRulesService']['DeleteRecordingRule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['settings.v1.RecordingRulesService']['DeleteRecordingRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['settings.v1.RecordingRulesService']['DeleteRecordingRule']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSettingsV1RecordingRulesServiceDeleteRecordingRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['settings.v1.RecordingRulesService']['DeleteRecordingRule']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['settings.v1.RecordingRulesService']['DeleteRecordingRule']['post']
        >[0]
        options: Parameters<
          (typeof client)['settings.v1.RecordingRulesService']['DeleteRecordingRule']['post']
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
              (typeof client)['settings.v1.RecordingRulesService']['DeleteRecordingRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['settings.v1.RecordingRulesService']['DeleteRecordingRule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          'settings.v1.RecordingRulesService'
        ].DeleteRecordingRule.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSettingsV1RecordingRulesServiceGetRecordingRuleKey() {
  return [
    'settings.v1.RecordingRulesService',
    '/settings.v1.RecordingRulesService/GetRecordingRule',
    'POST',
  ] as const
}

export function usePostSettingsV1RecordingRulesServiceGetRecordingRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['settings.v1.RecordingRulesService']['GetRecordingRule']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['settings.v1.RecordingRulesService']['GetRecordingRule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['settings.v1.RecordingRulesService']['GetRecordingRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['settings.v1.RecordingRulesService']['GetRecordingRule']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSettingsV1RecordingRulesServiceGetRecordingRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['settings.v1.RecordingRulesService']['GetRecordingRule']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['settings.v1.RecordingRulesService']['GetRecordingRule']['post']
        >[0]
        options: Parameters<
          (typeof client)['settings.v1.RecordingRulesService']['GetRecordingRule']['post']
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
              (typeof client)['settings.v1.RecordingRulesService']['GetRecordingRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['settings.v1.RecordingRulesService']['GetRecordingRule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          'settings.v1.RecordingRulesService'
        ].GetRecordingRule.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSettingsV1RecordingRulesServiceListRecordingRulesKey() {
  return [
    'settings.v1.RecordingRulesService',
    '/settings.v1.RecordingRulesService/ListRecordingRules',
    'POST',
  ] as const
}

export function usePostSettingsV1RecordingRulesServiceListRecordingRules<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['settings.v1.RecordingRulesService']['ListRecordingRules']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['settings.v1.RecordingRulesService']['ListRecordingRules']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['settings.v1.RecordingRulesService']['ListRecordingRules']['post']
      >[0]
      options: Parameters<
        (typeof client)['settings.v1.RecordingRulesService']['ListRecordingRules']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSettingsV1RecordingRulesServiceListRecordingRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['settings.v1.RecordingRulesService']['ListRecordingRules']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['settings.v1.RecordingRulesService']['ListRecordingRules']['post']
        >[0]
        options: Parameters<
          (typeof client)['settings.v1.RecordingRulesService']['ListRecordingRules']['post']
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
              (typeof client)['settings.v1.RecordingRulesService']['ListRecordingRules']['post']
            >[0]
            options: Parameters<
              (typeof client)['settings.v1.RecordingRulesService']['ListRecordingRules']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          'settings.v1.RecordingRulesService'
        ].ListRecordingRules.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSettingsV1RecordingRulesServiceUpsertRecordingRuleKey() {
  return [
    'settings.v1.RecordingRulesService',
    '/settings.v1.RecordingRulesService/UpsertRecordingRule',
    'POST',
  ] as const
}

export function usePostSettingsV1RecordingRulesServiceUpsertRecordingRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['settings.v1.RecordingRulesService']['UpsertRecordingRule']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['settings.v1.RecordingRulesService']['UpsertRecordingRule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['settings.v1.RecordingRulesService']['UpsertRecordingRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['settings.v1.RecordingRulesService']['UpsertRecordingRule']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSettingsV1RecordingRulesServiceUpsertRecordingRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['settings.v1.RecordingRulesService']['UpsertRecordingRule']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['settings.v1.RecordingRulesService']['UpsertRecordingRule']['post']
        >[0]
        options: Parameters<
          (typeof client)['settings.v1.RecordingRulesService']['UpsertRecordingRule']['post']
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
              (typeof client)['settings.v1.RecordingRulesService']['UpsertRecordingRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['settings.v1.RecordingRulesService']['UpsertRecordingRule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          'settings.v1.RecordingRulesService'
        ].UpsertRecordingRule.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
