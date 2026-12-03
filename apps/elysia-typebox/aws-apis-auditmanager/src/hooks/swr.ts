import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAccountKey() {
  return ['account'] as const
}

export function getAssessmentFrameworkShareRequestsKey() {
  return ['assessmentFrameworkShareRequests'] as const
}

export function getAssessmentFrameworkShareRequestsRequestTypeKey() {
  return ['assessmentFrameworkShareRequests#requestType'] as const
}

export function getAssessmentFrameworksKey() {
  return ['assessmentFrameworks'] as const
}

export function getAssessmentFrameworksFrameworkTypeKey() {
  return ['assessmentFrameworks#frameworkType'] as const
}

export function getAssessmentReportsKey() {
  return ['assessmentReports'] as const
}

export function getAssessmentsKey() {
  return ['assessments'] as const
}

export function getControlsKey() {
  return ['controls'] as const
}

export function getControlsControlTypeKey() {
  return ['controls#controlType'] as const
}

export function getDataSourceKeywordsSourceKey() {
  return ['dataSourceKeywords#source'] as const
}

export function getDelegationsKey() {
  return ['delegations'] as const
}

export function getInsightsKey() {
  return ['insights'] as const
}

export function getNotificationsKey() {
  return ['notifications'] as const
}

export function getServicesKey() {
  return ['services'] as const
}

export function getSettingsKey() {
  return ['settings'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getPutAssessmentsAssessmentIdAssociateToAssessmentReportKey() {
  return ['assessments', '/assessments/{assessmentId}/associateToAssessmentReport', 'PUT'] as const
}

export function usePutAssessmentsAssessmentIdAssociateToAssessmentReport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.assessments>['associateToAssessmentReport']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.assessments>['associateToAssessmentReport']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.assessments>['associateToAssessmentReport']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.assessments>['associateToAssessmentReport']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAssessmentsAssessmentIdAssociateToAssessmentReportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.assessments>['associateToAssessmentReport']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.assessments>['associateToAssessmentReport']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.assessments>['associateToAssessmentReport']['put']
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
              ReturnType<typeof client.assessments>['associateToAssessmentReport']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.assessments>['associateToAssessmentReport']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .assessments(params)
          .associateToAssessmentReport.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAssessmentsAssessmentIdBatchAssociateToAssessmentReportKey() {
  return [
    'assessments',
    '/assessments/{assessmentId}/batchAssociateToAssessmentReport',
    'PUT',
  ] as const
}

export function usePutAssessmentsAssessmentIdBatchAssociateToAssessmentReport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.assessments>['batchAssociateToAssessmentReport']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.assessments>['batchAssociateToAssessmentReport']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.assessments>['batchAssociateToAssessmentReport']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.assessments>['batchAssociateToAssessmentReport']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAssessmentsAssessmentIdBatchAssociateToAssessmentReportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.assessments>['batchAssociateToAssessmentReport']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.assessments>['batchAssociateToAssessmentReport']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.assessments>['batchAssociateToAssessmentReport']['put']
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
              ReturnType<typeof client.assessments>['batchAssociateToAssessmentReport']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.assessments>['batchAssociateToAssessmentReport']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .assessments(params)
          .batchAssociateToAssessmentReport.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAssessmentsAssessmentIdDelegationsKey() {
  return ['assessments', '/assessments/{assessmentId}/delegations', 'PUT'] as const
}

export function usePutAssessmentsAssessmentIdDelegations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['delegations']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assessments>['delegations']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.assessments>['delegations']['put']>[0]
        options?: Parameters<ReturnType<typeof client.assessments>['delegations']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAssessmentsAssessmentIdDelegationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assessments>['delegations']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.assessments>['delegations']['put']>[0]
        options?: Parameters<ReturnType<typeof client.assessments>['delegations']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.assessments>['delegations']['put']>[0]
            options?: Parameters<ReturnType<typeof client.assessments>['delegations']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .assessments(params)
          .delegations.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssessmentsAssessmentIdDelegationsKey() {
  return ['assessments', '/assessments/{assessmentId}/delegations', 'POST'] as const
}

export function usePostAssessmentsAssessmentIdDelegations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['delegations']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assessments>['delegations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.assessments>['delegations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.assessments>['delegations']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssessmentsAssessmentIdDelegationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assessments>['delegations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.assessments>['delegations']['post']>[0]
        options?: Parameters<ReturnType<typeof client.assessments>['delegations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.assessments>['delegations']['post']>[0]
            options?: Parameters<ReturnType<typeof client.assessments>['delegations']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .assessments(params)
          .delegations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAssessmentsAssessmentIdBatchDisassociateFromAssessmentReportKey() {
  return [
    'assessments',
    '/assessments/{assessmentId}/batchDisassociateFromAssessmentReport',
    'PUT',
  ] as const
}

export function usePutAssessmentsAssessmentIdBatchDisassociateFromAssessmentReport<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.assessments>['batchDisassociateFromAssessmentReport']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.assessments>['batchDisassociateFromAssessmentReport']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.assessments>['batchDisassociateFromAssessmentReport']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.assessments>['batchDisassociateFromAssessmentReport']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutAssessmentsAssessmentIdBatchDisassociateFromAssessmentReportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.assessments>['batchDisassociateFromAssessmentReport']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.assessments>['batchDisassociateFromAssessmentReport']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.assessments>['batchDisassociateFromAssessmentReport']['put']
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
              ReturnType<typeof client.assessments>['batchDisassociateFromAssessmentReport']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.assessments>['batchDisassociateFromAssessmentReport']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .assessments(params)
          .batchDisassociateFromAssessmentReport.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssessmentsAssessmentIdControlSetsControlSetIdControlsControlIdEvidenceKey() {
  return [
    'assessments',
    '/assessments/{assessmentId}/controlSets/{controlSetId}/controls/{controlId}/evidence',
    'POST',
  ] as const
}

export function usePostAssessmentsAssessmentIdControlSetsControlSetIdControlsControlIdEvidence<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
        >['evidence']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessments>[0],
  params2: Parameters<ReturnType<typeof client.assessments>['controlSets']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
            >['evidence']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
          >['evidence']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
          >['evidence']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostAssessmentsAssessmentIdControlSetsControlSetIdControlsControlIdEvidenceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
            >['evidence']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
          >['evidence']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
          >['evidence']['post']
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
              ReturnType<
                ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
              >['evidence']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
              >['evidence']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .assessments(params)
          .controlSets(params2)
          .controls(params3)
          .evidence.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAssessmentsKey(options?: Parameters<typeof client.assessments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assessments', '/assessments', keyArgs] as const
}

export function useGetAssessments<
  TError = Exclude<Awaited<ReturnType<typeof client.assessments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.assessments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.assessments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssessmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.assessments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.assessments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAssessments<
  TError = Exclude<Awaited<ReturnType<typeof client.assessments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.assessments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.assessments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssessmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.assessments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.assessments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAssessmentsKey() {
  return ['assessments', '/assessments', 'POST'] as const
}

export function usePostAssessments<
  TError = Exclude<Awaited<ReturnType<typeof client.assessments.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.assessments.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.assessments.post>[0]
      options?: Parameters<typeof client.assessments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssessmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.assessments.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.assessments.post>[0]
        options?: Parameters<typeof client.assessments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.assessments.post>[0]
            options?: Parameters<typeof client.assessments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.assessments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssessmentFrameworksKey() {
  return ['assessmentFrameworks', '/assessmentFrameworks', 'POST'] as const
}

export function usePostAssessmentFrameworks<
  TError = Exclude<Awaited<ReturnType<typeof client.assessmentFrameworks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.assessmentFrameworks.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.assessmentFrameworks.post>[0]
      options?: Parameters<typeof client.assessmentFrameworks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssessmentFrameworksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.assessmentFrameworks.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.assessmentFrameworks.post>[0]
        options?: Parameters<typeof client.assessmentFrameworks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.assessmentFrameworks.post>[0]
            options?: Parameters<typeof client.assessmentFrameworks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.assessmentFrameworks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssessmentsAssessmentIdReportsKey() {
  return ['assessments', '/assessments/{assessmentId}/reports', 'POST'] as const
}

export function usePostAssessmentsAssessmentIdReports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['reports']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assessments>['reports']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.assessments>['reports']['post']>[0]
        options?: Parameters<ReturnType<typeof client.assessments>['reports']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssessmentsAssessmentIdReportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assessments>['reports']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.assessments>['reports']['post']>[0]
        options?: Parameters<ReturnType<typeof client.assessments>['reports']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.assessments>['reports']['post']>[0]
            options?: Parameters<ReturnType<typeof client.assessments>['reports']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.assessments(params).reports.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostControlsKey() {
  return ['controls', '/controls', 'POST'] as const
}

export function usePostControls<
  TError = Exclude<Awaited<ReturnType<typeof client.controls.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.controls.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.controls.post>[0]
      options?: Parameters<typeof client.controls.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostControlsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.controls.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.controls.post>[0]
        options?: Parameters<typeof client.controls.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.controls.post>[0]
            options?: Parameters<typeof client.controls.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.controls.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAssessmentsAssessmentIdKey(params: Parameters<typeof client.assessments>[0]) {
  return ['assessments', '/assessments/{assessmentId}', params] as const
}

export function useGetAssessmentsAssessmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assessments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.assessments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssessmentsAssessmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assessments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.assessments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAssessmentsAssessmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assessments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.assessments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssessmentsAssessmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assessments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.assessments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAssessmentsAssessmentIdKey() {
  return ['assessments', '/assessments/{assessmentId}', 'PUT'] as const
}

export function usePutAssessmentsAssessmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assessments>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.assessments>['put']>[0]
        options?: Parameters<ReturnType<typeof client.assessments>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAssessmentsAssessmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assessments>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.assessments>['put']>[0]
        options?: Parameters<ReturnType<typeof client.assessments>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.assessments>['put']>[0]
            options?: Parameters<ReturnType<typeof client.assessments>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.assessments(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAssessmentsAssessmentIdKey() {
  return ['assessments', '/assessments/{assessmentId}', 'DELETE'] as const
}

export function useDeleteAssessmentsAssessmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assessments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.assessments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.assessments>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAssessmentsAssessmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assessments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.assessments>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.assessments>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.assessments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.assessments>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.assessments(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAssessmentFrameworksFrameworkIdKey(
  params: Parameters<typeof client.assessmentFrameworks>[0],
) {
  return ['assessmentFrameworks', '/assessmentFrameworks/{frameworkId}', params] as const
}

export function useGetAssessmentFrameworksFrameworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessmentFrameworks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.assessmentFrameworks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssessmentFrameworksFrameworkIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.assessmentFrameworks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAssessmentFrameworksFrameworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessmentFrameworks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.assessmentFrameworks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssessmentFrameworksFrameworkIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.assessmentFrameworks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAssessmentFrameworksFrameworkIdKey() {
  return ['assessmentFrameworks', '/assessmentFrameworks/{frameworkId}', 'PUT'] as const
}

export function usePutAssessmentFrameworksFrameworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworks>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessmentFrameworks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.assessmentFrameworks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.assessmentFrameworks>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAssessmentFrameworksFrameworkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.assessmentFrameworks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.assessmentFrameworks>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.assessmentFrameworks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.assessmentFrameworks>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.assessmentFrameworks(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAssessmentFrameworksFrameworkIdKey() {
  return ['assessmentFrameworks', '/assessmentFrameworks/{frameworkId}', 'DELETE'] as const
}

export function useDeleteAssessmentFrameworksFrameworkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworks>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessmentFrameworks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.assessmentFrameworks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.assessmentFrameworks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAssessmentFrameworksFrameworkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.assessmentFrameworks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.assessmentFrameworks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.assessmentFrameworks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.assessmentFrameworks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .assessmentFrameworks(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAssessmentsAssessmentIdReportsAssessmentReportIdKey() {
  return [
    'assessments',
    '/assessments/{assessmentId}/reports/{assessmentReportId}',
    'DELETE',
  ] as const
}

export function useDeleteAssessmentsAssessmentIdReportsAssessmentReportId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.assessments>['reports']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessments>[0],
  params2: Parameters<ReturnType<typeof client.assessments>['reports']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.assessments>['reports']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.assessments>['reports']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.assessments>['reports']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAssessmentsAssessmentIdReportsAssessmentReportIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.assessments>['reports']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.assessments>['reports']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.assessments>['reports']>['delete']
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
              ReturnType<ReturnType<typeof client.assessments>['reports']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.assessments>['reports']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .assessments(params)
          .reports(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetControlsControlIdKey(params: Parameters<typeof client.controls>[0]) {
  return ['controls', '/controls/{controlId}', params] as const
}

export function useGetControlsControlId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.controls>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.controls>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.controls>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.controls>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetControlsControlIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.controls>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.controls(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetControlsControlId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.controls>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.controls>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.controls>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.controls>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetControlsControlIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.controls>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.controls(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutControlsControlIdKey() {
  return ['controls', '/controls/{controlId}', 'PUT'] as const
}

export function usePutControlsControlId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.controls>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.controls>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.controls>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.controls>['put']>[0]
        options?: Parameters<ReturnType<typeof client.controls>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutControlsControlIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.controls>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.controls>['put']>[0]
        options?: Parameters<ReturnType<typeof client.controls>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.controls>['put']>[0]
            options?: Parameters<ReturnType<typeof client.controls>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.controls(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteControlsControlIdKey() {
  return ['controls', '/controls/{controlId}', 'DELETE'] as const
}

export function useDeleteControlsControlId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.controls>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.controls>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.controls>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.controls>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.controls>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteControlsControlIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.controls>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.controls>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.controls>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.controls>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.controls>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.controls(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountDeregisterAccountKey() {
  return ['account', '/account/deregisterAccount', 'POST'] as const
}

export function usePostAccountDeregisterAccount<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.deregisterAccount.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.account.deregisterAccount.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.account.deregisterAccount.post>[0]
      options?: Parameters<typeof client.account.deregisterAccount.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountDeregisterAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.account.deregisterAccount.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.account.deregisterAccount.post>[0]
        options?: Parameters<typeof client.account.deregisterAccount.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.account.deregisterAccount.post>[0]
            options?: Parameters<typeof client.account.deregisterAccount.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.deregisterAccount.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountDeregisterOrganizationAdminAccountKey() {
  return ['account', '/account/deregisterOrganizationAdminAccount', 'POST'] as const
}

export function usePostAccountDeregisterOrganizationAdminAccount<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.deregisterOrganizationAdminAccount.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.account.deregisterOrganizationAdminAccount.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.deregisterOrganizationAdminAccount.post>[0]
      options?: Parameters<typeof client.account.deregisterOrganizationAdminAccount.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountDeregisterOrganizationAdminAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.account.deregisterOrganizationAdminAccount.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.deregisterOrganizationAdminAccount.post>[0]
        options?: Parameters<typeof client.account.deregisterOrganizationAdminAccount.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.deregisterOrganizationAdminAccount.post>[0]
            options?: Parameters<typeof client.account.deregisterOrganizationAdminAccount.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.deregisterOrganizationAdminAccount.post(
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

export function getPutAssessmentsAssessmentIdDisassociateFromAssessmentReportKey() {
  return [
    'assessments',
    '/assessments/{assessmentId}/disassociateFromAssessmentReport',
    'PUT',
  ] as const
}

export function usePutAssessmentsAssessmentIdDisassociateFromAssessmentReport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.assessments>['disassociateFromAssessmentReport']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.assessments>['disassociateFromAssessmentReport']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.assessments>['disassociateFromAssessmentReport']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.assessments>['disassociateFromAssessmentReport']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAssessmentsAssessmentIdDisassociateFromAssessmentReportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.assessments>['disassociateFromAssessmentReport']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.assessments>['disassociateFromAssessmentReport']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.assessments>['disassociateFromAssessmentReport']['put']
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
              ReturnType<typeof client.assessments>['disassociateFromAssessmentReport']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.assessments>['disassociateFromAssessmentReport']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .assessments(params)
          .disassociateFromAssessmentReport.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountStatusKey() {
  return ['account', '/account/status'] as const
}

export function useGetAccountStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.account.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAccountStatusKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.account.status.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.account.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.status.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAccountStatusKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.account.status.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAssessmentsAssessmentIdReportsAssessmentReportIdUrlKey(
  params: Parameters<typeof client.assessments>[0],
  params2: Parameters<ReturnType<typeof client.assessments>['reports']>[0],
) {
  return [
    'assessments',
    '/assessments/{assessmentId}/reports/{assessmentReportId}/url',
    params,
    params2,
  ] as const
}

export function useGetAssessmentsAssessmentIdReportsAssessmentReportIdUrl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.assessments>['reports']>['url']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessments>[0],
  params2: Parameters<ReturnType<typeof client.assessments>['reports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.assessments>['reports']>['url']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.assessments>['reports']>['url']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssessmentsAssessmentIdReportsAssessmentReportIdUrlKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.assessments>['reports']>['url']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .assessments(params)
          .reports(params2)
          .url.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAssessmentsAssessmentIdReportsAssessmentReportIdUrl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.assessments>['reports']>['url']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessments>[0],
  params2: Parameters<ReturnType<typeof client.assessments>['reports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.assessments>['reports']>['url']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.assessments>['reports']>['url']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssessmentsAssessmentIdReportsAssessmentReportIdUrlKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.assessments>['reports']>['url']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .assessments(params)
          .reports(params2)
          .url.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAssessmentsAssessmentIdChangelogsKey(
  params: Parameters<typeof client.assessments>[0],
  options?: Parameters<ReturnType<typeof client.assessments>['changelogs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assessments', '/assessments/{assessmentId}/changelogs', params, keyArgs] as const
}

export function useGetAssessmentsAssessmentIdChangelogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['changelogs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assessments>['changelogs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.assessments>['changelogs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssessmentsAssessmentIdChangelogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assessments>['changelogs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.assessments(params).changelogs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAssessmentsAssessmentIdChangelogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['changelogs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assessments>['changelogs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.assessments>['changelogs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssessmentsAssessmentIdChangelogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assessments>['changelogs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.assessments(params).changelogs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDelegationsKey(options?: Parameters<typeof client.delegations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['delegations', '/delegations', keyArgs] as const
}

export function useGetDelegations<
  TError = Exclude<Awaited<ReturnType<typeof client.delegations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.delegations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.delegations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDelegationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.delegations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.delegations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDelegations<
  TError = Exclude<Awaited<ReturnType<typeof client.delegations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.delegations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.delegations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDelegationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.delegations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.delegations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceEvidenceIdKey(
  params: Parameters<typeof client.assessments>[0],
  params2: Parameters<ReturnType<typeof client.assessments>['controlSets']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
    >['evidence']
  >[0],
) {
  return [
    'assessments',
    '/assessments/{assessmentId}/controlSets/{controlSetId}/evidenceFolders/{evidenceFolderId}/evidence/{evidenceId}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function useGetAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceEvidenceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
          >['evidence']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessments>[0],
  params2: Parameters<ReturnType<typeof client.assessments>['controlSets']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
    >['evidence']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
              >['evidence']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
        >['evidence']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceEvidenceIdKey(
            params,
            params2,
            params3,
            params4,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
              >['evidence']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .assessments(params)
          .controlSets(params2)
          .evidenceFolders(params3)
          .evidence(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceEvidenceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
          >['evidence']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessments>[0],
  params2: Parameters<ReturnType<typeof client.assessments>['controlSets']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
    >['evidence']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
              >['evidence']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
        >['evidence']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceEvidenceIdKey(
            params,
            params2,
            params3,
            params4,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
              >['evidence']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .assessments(params)
          .controlSets(params2)
          .evidenceFolders(params3)
          .evidence(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceKey(
  params: Parameters<typeof client.assessments>[0],
  params2: Parameters<ReturnType<typeof client.assessments>['controlSets']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
    >['evidence']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'assessments',
    '/assessments/{assessmentId}/controlSets/{controlSetId}/evidenceFolders/{evidenceFolderId}/evidence',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidence<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
        >['evidence']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessments>[0],
  params2: Parameters<ReturnType<typeof client.assessments>['controlSets']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
            >['evidence']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
      >['evidence']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
            >['evidence']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .assessments(params)
          .controlSets(params2)
          .evidenceFolders(params3)
          .evidence.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidence<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
        >['evidence']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessments>[0],
  params2: Parameters<ReturnType<typeof client.assessments>['controlSets']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
            >['evidence']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
      >['evidence']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdEvidenceKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
            >['evidence']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .assessments(params)
          .controlSets(params2)
          .evidenceFolders(params3)
          .evidence.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdKey(
  params: Parameters<typeof client.assessments>[0],
  params2: Parameters<ReturnType<typeof client.assessments>['controlSets']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
  >[0],
) {
  return [
    'assessments',
    '/assessments/{assessmentId}/controlSets/{controlSetId}/evidenceFolders/{evidenceFolderId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessments>[0],
  params2: Parameters<ReturnType<typeof client.assessments>['controlSets']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .assessments(params)
          .controlSets(params2)
          .evidenceFolders(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessments>[0],
  params2: Parameters<ReturnType<typeof client.assessments>['controlSets']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssessmentsAssessmentIdControlSetsControlSetIdEvidenceFoldersEvidenceFolderIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.assessments>['controlSets']>['evidenceFolders']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .assessments(params)
          .controlSets(params2)
          .evidenceFolders(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAssessmentsAssessmentIdEvidenceFoldersKey(
  params: Parameters<typeof client.assessments>[0],
  options?: Parameters<ReturnType<typeof client.assessments>['evidenceFolders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assessments', '/assessments/{assessmentId}/evidenceFolders', params, keyArgs] as const
}

export function useGetAssessmentsAssessmentIdEvidenceFolders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['evidenceFolders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assessments>['evidenceFolders']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.assessments>['evidenceFolders']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssessmentsAssessmentIdEvidenceFoldersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assessments>['evidenceFolders']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.assessments(params).evidenceFolders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAssessmentsAssessmentIdEvidenceFolders<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['evidenceFolders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assessments>['evidenceFolders']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.assessments>['evidenceFolders']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssessmentsAssessmentIdEvidenceFoldersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assessments>['evidenceFolders']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.assessments(params).evidenceFolders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAssessmentsAssessmentIdEvidenceFoldersByAssessmentControlControlSetIdControlIdKey(
  params: Parameters<typeof client.assessments>[0],
  params2: Parameters<
    ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']>
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']>
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'assessments',
    '/assessments/{assessmentId}/evidenceFolders-by-assessment-control/{controlSetId}/{controlId}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetAssessmentsAssessmentIdEvidenceFoldersByAssessmentControlControlSetIdControlId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessments>[0],
  params2: Parameters<
    ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']>
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssessmentsAssessmentIdEvidenceFoldersByAssessmentControlControlSetIdControlIdKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .assessments(params)
          ['evidenceFolders-by-assessment-control'](params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAssessmentsAssessmentIdEvidenceFoldersByAssessmentControlControlSetIdControlId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessments>[0],
  params2: Parameters<
    ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']
  >[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']>
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']>
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssessmentsAssessmentIdEvidenceFoldersByAssessmentControlControlSetIdControlIdKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.assessments>['evidenceFolders-by-assessment-control']
              >
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .assessments(params)
          ['evidenceFolders-by-assessment-control'](params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInsightsKey() {
  return ['insights', '/insights'] as const
}

export function useGetInsights<
  TError = Exclude<Awaited<ReturnType<typeof client.insights.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.insights.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.insights.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetInsightsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.insights.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.insights.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInsights<
  TError = Exclude<Awaited<ReturnType<typeof client.insights.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.insights.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.insights.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetInsightsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.insights.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.insights.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInsightsAssessmentsAssessmentIdKey(
  params: Parameters<typeof client.insights.assessments>[0],
) {
  return ['insights', '/insights/assessments/{assessmentId}', params] as const
}

export function useGetInsightsAssessmentsAssessmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.insights.assessments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.insights.assessments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.insights.assessments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.insights.assessments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsightsAssessmentsAssessmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.insights.assessments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.insights.assessments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInsightsAssessmentsAssessmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.insights.assessments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.insights.assessments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.insights.assessments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.insights.assessments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsightsAssessmentsAssessmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.insights.assessments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.insights.assessments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountOrganizationAdminAccountKey() {
  return ['account', '/account/organizationAdminAccount'] as const
}

export function useGetAccountOrganizationAdminAccount<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.organizationAdminAccount.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.account.organizationAdminAccount.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.organizationAdminAccount.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountOrganizationAdminAccountKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.account.organizationAdminAccount.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.organizationAdminAccount.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountOrganizationAdminAccount<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.organizationAdminAccount.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.account.organizationAdminAccount.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.organizationAdminAccount.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountOrganizationAdminAccountKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.account.organizationAdminAccount.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.organizationAdminAccount.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetServicesKey() {
  return ['services', '/services'] as const
}

export function useGetServices<
  TError = Exclude<Awaited<ReturnType<typeof client.services.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.services.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetServicesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetServices<
  TError = Exclude<Awaited<ReturnType<typeof client.services.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.services.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetServicesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.services.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSettingsAttributeKey(params: Parameters<typeof client.settings>[0]) {
  return ['settings', '/settings/{attribute}', params] as const
}

export function useGetSettingsAttribute<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.settings>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.settings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.settings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.settings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsAttributeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.settings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSettingsAttribute<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.settings>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.settings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.settings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.settings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSettingsAttributeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.settings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.settings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInsightsControlsByAssessmentControlDomainIdAssessmentIdKey(
  options: Parameters<
    (typeof client.insights)['controls-by-assessment#controlDomainId&assessmentId']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'insights',
    '/insights/controls-by-assessment#controlDomainId&assessmentId',
    keyArgs,
  ] as const
}

export function useGetInsightsControlsByAssessmentControlDomainIdAssessmentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.insights)['controls-by-assessment#controlDomainId&assessmentId']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.insights)['controls-by-assessment#controlDomainId&assessmentId']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.insights)['controls-by-assessment#controlDomainId&assessmentId']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsightsControlsByAssessmentControlDomainIdAssessmentIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.insights)['controls-by-assessment#controlDomainId&assessmentId']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.insights['controls-by-assessment#controlDomainId&assessmentId'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInsightsControlsByAssessmentControlDomainIdAssessmentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.insights)['controls-by-assessment#controlDomainId&assessmentId']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.insights)['controls-by-assessment#controlDomainId&assessmentId']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.insights)['controls-by-assessment#controlDomainId&assessmentId']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsightsControlsByAssessmentControlDomainIdAssessmentIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.insights)['controls-by-assessment#controlDomainId&assessmentId']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.insights['controls-by-assessment#controlDomainId&assessmentId'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAssessmentFrameworkShareRequestsRequestTypeKey(
  options: Parameters<(typeof client)['assessmentFrameworkShareRequests#requestType']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'assessmentFrameworkShareRequests#requestType',
    '/assessmentFrameworkShareRequests#requestType',
    keyArgs,
  ] as const
}

export function useGetAssessmentFrameworkShareRequestsRequestType<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['assessmentFrameworkShareRequests#requestType']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['assessmentFrameworkShareRequests#requestType']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['assessmentFrameworkShareRequests#requestType']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssessmentFrameworkShareRequestsRequestTypeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['assessmentFrameworkShareRequests#requestType']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['assessmentFrameworkShareRequests#requestType'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAssessmentFrameworkShareRequestsRequestType<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['assessmentFrameworkShareRequests#requestType']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['assessmentFrameworkShareRequests#requestType']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['assessmentFrameworkShareRequests#requestType']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssessmentFrameworkShareRequestsRequestTypeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['assessmentFrameworkShareRequests#requestType']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['assessmentFrameworkShareRequests#requestType'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAssessmentFrameworksFrameworkTypeKey(
  options: Parameters<(typeof client)['assessmentFrameworks#frameworkType']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'assessmentFrameworks#frameworkType',
    '/assessmentFrameworks#frameworkType',
    keyArgs,
  ] as const
}

export function useGetAssessmentFrameworksFrameworkType<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['assessmentFrameworks#frameworkType']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['assessmentFrameworks#frameworkType']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['assessmentFrameworks#frameworkType']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssessmentFrameworksFrameworkTypeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['assessmentFrameworks#frameworkType']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['assessmentFrameworks#frameworkType'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAssessmentFrameworksFrameworkType<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['assessmentFrameworks#frameworkType']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['assessmentFrameworks#frameworkType']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['assessmentFrameworks#frameworkType']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssessmentFrameworksFrameworkTypeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['assessmentFrameworks#frameworkType']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['assessmentFrameworks#frameworkType'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAssessmentReportsKey(
  options?: Parameters<typeof client.assessmentReports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assessmentReports', '/assessmentReports', keyArgs] as const
}

export function useGetAssessmentReports<
  TError = Exclude<Awaited<ReturnType<typeof client.assessmentReports.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.assessmentReports.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.assessmentReports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssessmentReportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.assessmentReports.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.assessmentReports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAssessmentReports<
  TError = Exclude<Awaited<ReturnType<typeof client.assessmentReports.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.assessmentReports.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.assessmentReports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssessmentReportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.assessmentReports.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.assessmentReports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInsightsControlDomainsKey(
  options?: Parameters<(typeof client.insights)['control-domains']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['insights', '/insights/control-domains', keyArgs] as const
}

export function useGetInsightsControlDomains<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.insights)['control-domains']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.insights)['control-domains']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.insights)['control-domains']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsightsControlDomainsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.insights)['control-domains']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.insights['control-domains'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInsightsControlDomains<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.insights)['control-domains']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.insights)['control-domains']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.insights)['control-domains']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsightsControlDomainsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.insights)['control-domains']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.insights['control-domains'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInsightsControlDomainsByAssessmentAssessmentIdKey(
  options: Parameters<
    (typeof client.insights)['control-domains-by-assessment#assessmentId']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['insights', '/insights/control-domains-by-assessment#assessmentId', keyArgs] as const
}

export function useGetInsightsControlDomainsByAssessmentAssessmentId<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.insights)['control-domains-by-assessment#assessmentId']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.insights)['control-domains-by-assessment#assessmentId']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.insights)['control-domains-by-assessment#assessmentId']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsightsControlDomainsByAssessmentAssessmentIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.insights)['control-domains-by-assessment#assessmentId']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.insights['control-domains-by-assessment#assessmentId'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInsightsControlDomainsByAssessmentAssessmentId<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.insights)['control-domains-by-assessment#assessmentId']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.insights)['control-domains-by-assessment#assessmentId']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.insights)['control-domains-by-assessment#assessmentId']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsightsControlDomainsByAssessmentAssessmentIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.insights)['control-domains-by-assessment#assessmentId']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.insights['control-domains-by-assessment#assessmentId'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInsightsControlsControlDomainIdKey(
  options: Parameters<(typeof client.insights)['controls#controlDomainId']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['insights', '/insights/controls#controlDomainId', keyArgs] as const
}

export function useGetInsightsControlsControlDomainId<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.insights)['controls#controlDomainId']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.insights)['controls#controlDomainId']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.insights)['controls#controlDomainId']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsightsControlsControlDomainIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.insights)['controls#controlDomainId']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.insights['controls#controlDomainId'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInsightsControlsControlDomainId<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.insights)['controls#controlDomainId']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.insights)['controls#controlDomainId']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.insights)['controls#controlDomainId']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInsightsControlsControlDomainIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.insights)['controls#controlDomainId']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.insights['controls#controlDomainId'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetControlsControlTypeKey(
  options: Parameters<(typeof client)['controls#controlType']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['controls#controlType', '/controls#controlType', keyArgs] as const
}

export function useGetControlsControlType<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['controls#controlType']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['controls#controlType']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['controls#controlType']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetControlsControlTypeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['controls#controlType']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['controls#controlType'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetControlsControlType<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['controls#controlType']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['controls#controlType']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['controls#controlType']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetControlsControlTypeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['controls#controlType']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['controls#controlType'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDataSourceKeywordsSourceKey(
  options: Parameters<(typeof client)['dataSourceKeywords#source']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dataSourceKeywords#source', '/dataSourceKeywords#source', keyArgs] as const
}

export function useGetDataSourceKeywordsSource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dataSourceKeywords#source']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['dataSourceKeywords#source']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['dataSourceKeywords#source']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourceKeywordsSourceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['dataSourceKeywords#source']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dataSourceKeywords#source'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDataSourceKeywordsSource<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['dataSourceKeywords#source']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['dataSourceKeywords#source']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['dataSourceKeywords#source']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDataSourceKeywordsSourceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['dataSourceKeywords#source']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['dataSourceKeywords#source'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetNotificationsKey(options?: Parameters<typeof client.notifications.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['notifications', '/notifications', keyArgs] as const
}

export function useGetNotifications<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.notifications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notifications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetNotifications<
  TError = Exclude<Awaited<ReturnType<typeof client.notifications.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.notifications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetNotificationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.notifications.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.notifications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTagsResourceArnKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
}

export function useGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagsResourceArnKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagsResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tags(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountRegisterAccountKey() {
  return ['account', '/account/registerAccount', 'POST'] as const
}

export function usePostAccountRegisterAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.account.registerAccount.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.account.registerAccount.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.registerAccount.post>[0]
      options?: Parameters<typeof client.account.registerAccount.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountRegisterAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.account.registerAccount.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.registerAccount.post>[0]
        options?: Parameters<typeof client.account.registerAccount.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.registerAccount.post>[0]
            options?: Parameters<typeof client.account.registerAccount.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.registerAccount.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountRegisterOrganizationAdminAccountKey() {
  return ['account', '/account/registerOrganizationAdminAccount', 'POST'] as const
}

export function usePostAccountRegisterOrganizationAdminAccount<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.registerOrganizationAdminAccount.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.account.registerOrganizationAdminAccount.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.registerOrganizationAdminAccount.post>[0]
      options?: Parameters<typeof client.account.registerOrganizationAdminAccount.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountRegisterOrganizationAdminAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.account.registerOrganizationAdminAccount.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.registerOrganizationAdminAccount.post>[0]
        options?: Parameters<typeof client.account.registerOrganizationAdminAccount.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.registerOrganizationAdminAccount.post>[0]
            options?: Parameters<typeof client.account.registerOrganizationAdminAccount.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.registerOrganizationAdminAccount.post(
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

export function getPostAssessmentFrameworksFrameworkIdShareRequestsKey() {
  return [
    'assessmentFrameworks',
    '/assessmentFrameworks/{frameworkId}/shareRequests',
    'POST',
  ] as const
}

export function usePostAssessmentFrameworksFrameworkIdShareRequests<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.assessmentFrameworks>['shareRequests']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessmentFrameworks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.assessmentFrameworks>['shareRequests']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.assessmentFrameworks>['shareRequests']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.assessmentFrameworks>['shareRequests']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssessmentFrameworksFrameworkIdShareRequestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.assessmentFrameworks>['shareRequests']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.assessmentFrameworks>['shareRequests']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.assessmentFrameworks>['shareRequests']['post']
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
              ReturnType<typeof client.assessmentFrameworks>['shareRequests']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.assessmentFrameworks>['shareRequests']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .assessmentFrameworks(params)
          .shareRequests.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAssessmentsAssessmentIdControlSetsControlSetIdControlsControlIdKey() {
  return [
    'assessments',
    '/assessments/{assessmentId}/controlSets/{controlSetId}/controls/{controlId}',
    'PUT',
  ] as const
}

export function usePutAssessmentsAssessmentIdControlSetsControlSetIdControlsControlId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessments>[0],
  params2: Parameters<ReturnType<typeof client.assessments>['controlSets']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutAssessmentsAssessmentIdControlSetsControlSetIdControlsControlIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
          >['put']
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
              ReturnType<
                ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.assessments>['controlSets']>['controls']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .assessments(params)
          .controlSets(params2)
          .controls(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAssessmentsAssessmentIdControlSetsControlSetIdStatusKey() {
  return [
    'assessments',
    '/assessments/{assessmentId}/controlSets/{controlSetId}/status',
    'PUT',
  ] as const
}

export function usePutAssessmentsAssessmentIdControlSetsControlSetIdStatus<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.assessments>['controlSets']>['status']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessments>[0],
  params2: Parameters<ReturnType<typeof client.assessments>['controlSets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.assessments>['controlSets']>['status']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['status']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAssessmentsAssessmentIdControlSetsControlSetIdStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.assessments>['controlSets']>['status']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['status']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.assessments>['controlSets']>['status']['put']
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
              ReturnType<ReturnType<typeof client.assessments>['controlSets']>['status']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.assessments>['controlSets']>['status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .assessments(params)
          .controlSets(params2)
          .status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAssessmentFrameworkShareRequestsRequestIdKey() {
  return [
    'assessmentFrameworkShareRequests',
    '/assessmentFrameworkShareRequests/{requestId}',
    'PUT',
  ] as const
}

export function usePutAssessmentFrameworkShareRequestsRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworkShareRequests>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessmentFrameworkShareRequests>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworkShareRequests>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.assessmentFrameworkShareRequests>['put']>[0]
        options?: Parameters<ReturnType<typeof client.assessmentFrameworkShareRequests>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAssessmentFrameworkShareRequestsRequestIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assessmentFrameworkShareRequests>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.assessmentFrameworkShareRequests>['put']>[0]
        options?: Parameters<ReturnType<typeof client.assessmentFrameworkShareRequests>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.assessmentFrameworkShareRequests>['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.assessmentFrameworkShareRequests>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .assessmentFrameworkShareRequests(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAssessmentsAssessmentIdStatusKey() {
  return ['assessments', '/assessments/{assessmentId}/status', 'PUT'] as const
}

export function usePutAssessmentsAssessmentIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.assessments>['status']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.assessments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assessments>['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.assessments>['status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.assessments>['status']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAssessmentsAssessmentIdStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assessments>['status']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.assessments>['status']['put']>[0]
        options?: Parameters<ReturnType<typeof client.assessments>['status']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.assessments>['status']['put']>[0]
            options?: Parameters<ReturnType<typeof client.assessments>['status']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.assessments(params).status.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutSettingsKey() {
  return ['settings', '/settings', 'PUT'] as const
}

export function usePutSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.settings.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.settings.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.settings.put>[0]
      options?: Parameters<typeof client.settings.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.settings.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.settings.put>[0]
        options?: Parameters<typeof client.settings.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.settings.put>[0]
            options?: Parameters<typeof client.settings.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.settings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAssessmentReportsIntegrityKey() {
  return ['assessmentReports', '/assessmentReports/integrity', 'POST'] as const
}

export function usePostAssessmentReportsIntegrity<
  TError = Exclude<
    Awaited<ReturnType<typeof client.assessmentReports.integrity.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.assessmentReports.integrity.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.assessmentReports.integrity.post>[0]
      options?: Parameters<typeof client.assessmentReports.integrity.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssessmentReportsIntegrityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.assessmentReports.integrity.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.assessmentReports.integrity.post>[0]
        options?: Parameters<typeof client.assessmentReports.integrity.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.assessmentReports.integrity.post>[0]
            options?: Parameters<typeof client.assessmentReports.integrity.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.assessmentReports.integrity.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
