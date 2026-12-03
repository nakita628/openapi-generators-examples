import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetTextractAnalyzeDocumentKey() {
  return ['#X-Amz-Target=Textract.AnalyzeDocument'] as const
}

export function getXAmzTargetTextractAnalyzeExpenseKey() {
  return ['#X-Amz-Target=Textract.AnalyzeExpense'] as const
}

export function getXAmzTargetTextractAnalyzeIDKey() {
  return ['#X-Amz-Target=Textract.AnalyzeID'] as const
}

export function getXAmzTargetTextractDetectDocumentTextKey() {
  return ['#X-Amz-Target=Textract.DetectDocumentText'] as const
}

export function getXAmzTargetTextractGetDocumentAnalysisKey() {
  return ['#X-Amz-Target=Textract.GetDocumentAnalysis'] as const
}

export function getXAmzTargetTextractGetDocumentTextDetectionKey() {
  return ['#X-Amz-Target=Textract.GetDocumentTextDetection'] as const
}

export function getXAmzTargetTextractGetExpenseAnalysisKey() {
  return ['#X-Amz-Target=Textract.GetExpenseAnalysis'] as const
}

export function getXAmzTargetTextractGetLendingAnalysisKey() {
  return ['#X-Amz-Target=Textract.GetLendingAnalysis'] as const
}

export function getXAmzTargetTextractGetLendingAnalysisSummaryKey() {
  return ['#X-Amz-Target=Textract.GetLendingAnalysisSummary'] as const
}

export function getXAmzTargetTextractStartDocumentAnalysisKey() {
  return ['#X-Amz-Target=Textract.StartDocumentAnalysis'] as const
}

export function getXAmzTargetTextractStartDocumentTextDetectionKey() {
  return ['#X-Amz-Target=Textract.StartDocumentTextDetection'] as const
}

export function getXAmzTargetTextractStartExpenseAnalysisKey() {
  return ['#X-Amz-Target=Textract.StartExpenseAnalysis'] as const
}

export function getXAmzTargetTextractStartLendingAnalysisKey() {
  return ['#X-Amz-Target=Textract.StartLendingAnalysis'] as const
}

export function getPostXAmzTargetTextractAnalyzeDocumentKey() {
  return [
    '#X-Amz-Target=Textract.AnalyzeDocument',
    '/#X-Amz-Target=Textract.AnalyzeDocument',
    'POST',
  ] as const
}

export function usePostXAmzTargetTextractAnalyzeDocument<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=Textract.AnalyzeDocument']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Textract.AnalyzeDocument']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Textract.AnalyzeDocument']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Textract.AnalyzeDocument']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTextractAnalyzeDocumentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Textract.AnalyzeDocument']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Textract.AnalyzeDocument']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=Textract.AnalyzeDocument']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=Textract.AnalyzeDocument']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Textract.AnalyzeDocument']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Textract.AnalyzeDocument'].post(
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

export function getPostXAmzTargetTextractAnalyzeExpenseKey() {
  return [
    '#X-Amz-Target=Textract.AnalyzeExpense',
    '/#X-Amz-Target=Textract.AnalyzeExpense',
    'POST',
  ] as const
}

export function usePostXAmzTargetTextractAnalyzeExpense<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=Textract.AnalyzeExpense']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Textract.AnalyzeExpense']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Textract.AnalyzeExpense']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Textract.AnalyzeExpense']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTextractAnalyzeExpenseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Textract.AnalyzeExpense']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Textract.AnalyzeExpense']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=Textract.AnalyzeExpense']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=Textract.AnalyzeExpense']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=Textract.AnalyzeExpense']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Textract.AnalyzeExpense'].post(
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

export function getPostXAmzTargetTextractAnalyzeIDKey() {
  return ['#X-Amz-Target=Textract.AnalyzeID', '/#X-Amz-Target=Textract.AnalyzeID', 'POST'] as const
}

export function usePostXAmzTargetTextractAnalyzeID<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=Textract.AnalyzeID']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Textract.AnalyzeID']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Textract.AnalyzeID']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Textract.AnalyzeID']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTextractAnalyzeIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Textract.AnalyzeID']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Textract.AnalyzeID']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=Textract.AnalyzeID']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=Textract.AnalyzeID']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=Textract.AnalyzeID']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Textract.AnalyzeID'].post(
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

export function getPostXAmzTargetTextractDetectDocumentTextKey() {
  return [
    '#X-Amz-Target=Textract.DetectDocumentText',
    '/#X-Amz-Target=Textract.DetectDocumentText',
    'POST',
  ] as const
}

export function usePostXAmzTargetTextractDetectDocumentText<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Textract.DetectDocumentText']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Textract.DetectDocumentText']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Textract.DetectDocumentText']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Textract.DetectDocumentText']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTextractDetectDocumentTextKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Textract.DetectDocumentText']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Textract.DetectDocumentText']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=Textract.DetectDocumentText']['post']>[1]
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
              (typeof client)['#X-Amz-Target=Textract.DetectDocumentText']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Textract.DetectDocumentText']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Textract.DetectDocumentText'].post(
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

export function getPostXAmzTargetTextractGetDocumentAnalysisKey() {
  return [
    '#X-Amz-Target=Textract.GetDocumentAnalysis',
    '/#X-Amz-Target=Textract.GetDocumentAnalysis',
    'POST',
  ] as const
}

export function usePostXAmzTargetTextractGetDocumentAnalysis<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Textract.GetDocumentAnalysis']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Textract.GetDocumentAnalysis']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Textract.GetDocumentAnalysis']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Textract.GetDocumentAnalysis']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTextractGetDocumentAnalysisKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Textract.GetDocumentAnalysis']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Textract.GetDocumentAnalysis']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Textract.GetDocumentAnalysis']['post']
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
              (typeof client)['#X-Amz-Target=Textract.GetDocumentAnalysis']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Textract.GetDocumentAnalysis']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Textract.GetDocumentAnalysis'].post(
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

export function getPostXAmzTargetTextractGetDocumentTextDetectionKey() {
  return [
    '#X-Amz-Target=Textract.GetDocumentTextDetection',
    '/#X-Amz-Target=Textract.GetDocumentTextDetection',
    'POST',
  ] as const
}

export function usePostXAmzTargetTextractGetDocumentTextDetection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Textract.GetDocumentTextDetection']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Textract.GetDocumentTextDetection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Textract.GetDocumentTextDetection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Textract.GetDocumentTextDetection']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTextractGetDocumentTextDetectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Textract.GetDocumentTextDetection']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Textract.GetDocumentTextDetection']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Textract.GetDocumentTextDetection']['post']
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
              (typeof client)['#X-Amz-Target=Textract.GetDocumentTextDetection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Textract.GetDocumentTextDetection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Textract.GetDocumentTextDetection'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTextractGetExpenseAnalysisKey() {
  return [
    '#X-Amz-Target=Textract.GetExpenseAnalysis',
    '/#X-Amz-Target=Textract.GetExpenseAnalysis',
    'POST',
  ] as const
}

export function usePostXAmzTargetTextractGetExpenseAnalysis<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Textract.GetExpenseAnalysis']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Textract.GetExpenseAnalysis']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Textract.GetExpenseAnalysis']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Textract.GetExpenseAnalysis']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTextractGetExpenseAnalysisKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Textract.GetExpenseAnalysis']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Textract.GetExpenseAnalysis']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=Textract.GetExpenseAnalysis']['post']>[1]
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
              (typeof client)['#X-Amz-Target=Textract.GetExpenseAnalysis']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Textract.GetExpenseAnalysis']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Textract.GetExpenseAnalysis'].post(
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

export function getPostXAmzTargetTextractGetLendingAnalysisKey() {
  return [
    '#X-Amz-Target=Textract.GetLendingAnalysis',
    '/#X-Amz-Target=Textract.GetLendingAnalysis',
    'POST',
  ] as const
}

export function usePostXAmzTargetTextractGetLendingAnalysis<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Textract.GetLendingAnalysis']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Textract.GetLendingAnalysis']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Textract.GetLendingAnalysis']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Textract.GetLendingAnalysis']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTextractGetLendingAnalysisKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Textract.GetLendingAnalysis']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Textract.GetLendingAnalysis']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=Textract.GetLendingAnalysis']['post']>[1]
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
              (typeof client)['#X-Amz-Target=Textract.GetLendingAnalysis']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Textract.GetLendingAnalysis']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Textract.GetLendingAnalysis'].post(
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

export function getPostXAmzTargetTextractGetLendingAnalysisSummaryKey() {
  return [
    '#X-Amz-Target=Textract.GetLendingAnalysisSummary',
    '/#X-Amz-Target=Textract.GetLendingAnalysisSummary',
    'POST',
  ] as const
}

export function usePostXAmzTargetTextractGetLendingAnalysisSummary<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Textract.GetLendingAnalysisSummary']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Textract.GetLendingAnalysisSummary']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Textract.GetLendingAnalysisSummary']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Textract.GetLendingAnalysisSummary']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTextractGetLendingAnalysisSummaryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Textract.GetLendingAnalysisSummary']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Textract.GetLendingAnalysisSummary']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Textract.GetLendingAnalysisSummary']['post']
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
              (typeof client)['#X-Amz-Target=Textract.GetLendingAnalysisSummary']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Textract.GetLendingAnalysisSummary']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Textract.GetLendingAnalysisSummary'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTextractStartDocumentAnalysisKey() {
  return [
    '#X-Amz-Target=Textract.StartDocumentAnalysis',
    '/#X-Amz-Target=Textract.StartDocumentAnalysis',
    'POST',
  ] as const
}

export function usePostXAmzTargetTextractStartDocumentAnalysis<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Textract.StartDocumentAnalysis']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Textract.StartDocumentAnalysis']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Textract.StartDocumentAnalysis']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Textract.StartDocumentAnalysis']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTextractStartDocumentAnalysisKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Textract.StartDocumentAnalysis']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Textract.StartDocumentAnalysis']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Textract.StartDocumentAnalysis']['post']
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
              (typeof client)['#X-Amz-Target=Textract.StartDocumentAnalysis']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Textract.StartDocumentAnalysis']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Textract.StartDocumentAnalysis'].post(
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

export function getPostXAmzTargetTextractStartDocumentTextDetectionKey() {
  return [
    '#X-Amz-Target=Textract.StartDocumentTextDetection',
    '/#X-Amz-Target=Textract.StartDocumentTextDetection',
    'POST',
  ] as const
}

export function usePostXAmzTargetTextractStartDocumentTextDetection<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Textract.StartDocumentTextDetection']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Textract.StartDocumentTextDetection']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Textract.StartDocumentTextDetection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Textract.StartDocumentTextDetection']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTextractStartDocumentTextDetectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Textract.StartDocumentTextDetection']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Textract.StartDocumentTextDetection']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Textract.StartDocumentTextDetection']['post']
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
              (typeof client)['#X-Amz-Target=Textract.StartDocumentTextDetection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Textract.StartDocumentTextDetection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Textract.StartDocumentTextDetection'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTextractStartExpenseAnalysisKey() {
  return [
    '#X-Amz-Target=Textract.StartExpenseAnalysis',
    '/#X-Amz-Target=Textract.StartExpenseAnalysis',
    'POST',
  ] as const
}

export function usePostXAmzTargetTextractStartExpenseAnalysis<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Textract.StartExpenseAnalysis']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Textract.StartExpenseAnalysis']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Textract.StartExpenseAnalysis']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Textract.StartExpenseAnalysis']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTextractStartExpenseAnalysisKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Textract.StartExpenseAnalysis']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Textract.StartExpenseAnalysis']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Textract.StartExpenseAnalysis']['post']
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
              (typeof client)['#X-Amz-Target=Textract.StartExpenseAnalysis']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Textract.StartExpenseAnalysis']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Textract.StartExpenseAnalysis'].post(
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

export function getPostXAmzTargetTextractStartLendingAnalysisKey() {
  return [
    '#X-Amz-Target=Textract.StartLendingAnalysis',
    '/#X-Amz-Target=Textract.StartLendingAnalysis',
    'POST',
  ] as const
}

export function usePostXAmzTargetTextractStartLendingAnalysis<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Textract.StartLendingAnalysis']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Textract.StartLendingAnalysis']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Textract.StartLendingAnalysis']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Textract.StartLendingAnalysis']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTextractStartLendingAnalysisKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Textract.StartLendingAnalysis']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Textract.StartLendingAnalysis']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Textract.StartLendingAnalysis']['post']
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
              (typeof client)['#X-Amz-Target=Textract.StartLendingAnalysis']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Textract.StartLendingAnalysis']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Textract.StartLendingAnalysis'].post(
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
